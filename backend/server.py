from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import logging
import base64
import re
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Annotated

import bcrypt
import jwt
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request, UploadFile, File, Form
from fastapi.responses import Response
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, BeforeValidator, ConfigDict

# ---------------------------------------------------------------------------
# Database
# ---------------------------------------------------------------------------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"

app = FastAPI(title="Tevel Cyber Corps API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
PyObjectId = Annotated[str, BeforeValidator(str)]


def now_utc() -> datetime:
    return datetime.now(timezone.utc)


def slugify(text: str) -> str:
    text = re.sub(r'[^\w\s-]', '', text.lower()).strip()
    return re.sub(r'[\s_-]+', '-', text)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": now_utc() + timedelta(days=7),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> dict:
    if credentials is None:
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


def serialize(doc: dict) -> dict:
    if not doc:
        return doc
    doc = dict(doc)
    doc["id"] = str(doc.pop("_id"))
    return doc


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class LoginInput(BaseModel):
    email: EmailStr
    password: str


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = ""
    phone: Optional[str] = ""
    interest: Optional[str] = "General Enquiry"
    message: str


class NewsletterCreate(BaseModel):
    email: EmailStr


class BlogInput(BaseModel):
    title: str
    category: str = "Threat Intelligence"
    excerpt: str = ""
    content: str = ""
    author: str = "Tevel Practitioner"
    cover_image: Optional[str] = ""
    published: bool = True


class ResearchInput(BaseModel):
    title: str
    type: str = "Threat Landscape Report"
    summary: str = ""
    content: str = ""
    author: str = "Tevel Research"
    published: bool = True


# ---------------------------------------------------------------------------
# Auth routes
# ---------------------------------------------------------------------------
@api_router.post("/auth/login")
async def login(data: LoginInput):
    email = data.email.lower().strip()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(str(user["_id"]), email)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {"id": str(user["_id"]), "email": user["email"], "name": user.get("name", "Admin"), "role": user.get("role", "admin")},
    }


@api_router.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return {"id": user["_id"], "email": user["email"], "name": user.get("name", "Admin"), "role": user.get("role", "admin")}


# ---------------------------------------------------------------------------
# Public routes
# ---------------------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "Tevel Cyber Corps API"}


@api_router.post("/leads")
async def create_lead(data: LeadCreate):
    doc = data.model_dump()
    doc["status"] = "new"
    doc["created_at"] = now_utc().isoformat()
    result = await db.leads.insert_one(doc)
    return {"id": str(result.inserted_id), "message": "Thank you. Our team will reach out within one business day."}


@api_router.post("/newsletter")
async def subscribe(data: NewsletterCreate):
    email = data.email.lower().strip()
    existing = await db.newsletter.find_one({"email": email})
    if existing:
        return {"message": "You are already subscribed."}
    await db.newsletter.insert_one({"email": email, "created_at": now_utc().isoformat()})
    return {"message": "Subscribed. Welcome to the Tevel intelligence briefing."}


@api_router.post("/careers/apply")
async def apply(
    name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(""),
    role: str = Form(...),
    cover_letter: str = Form(""),
    resume: Optional[UploadFile] = File(None),
):
    doc = {
        "name": name,
        "email": email.lower().strip(),
        "phone": phone,
        "role": role,
        "cover_letter": cover_letter,
        "status": "new",
        "created_at": now_utc().isoformat(),
    }
    if resume is not None:
        content = await resume.read()
        if len(content) > 8 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Resume exceeds 8MB limit")
        doc["resume_filename"] = resume.filename
        doc["resume_content_type"] = resume.content_type
        doc["resume_data"] = base64.b64encode(content).decode("utf-8")
    result = await db.applications.insert_one(doc)
    return {"id": str(result.inserted_id), "message": "Application received. We will be in touch if there is a fit."}


@api_router.get("/blog")
async def list_blog(category: Optional[str] = None):
    query = {"published": True}
    if category and category != "All":
        query["category"] = category
    posts = await db.blog.find(query).sort("created_at", -1).to_list(200)
    return [serialize(p) for p in posts]


@api_router.get("/blog/{slug}")
async def get_blog(slug: str):
    post = await db.blog.find_one({"slug": slug, "published": True})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return serialize(post)


@api_router.get("/research")
async def list_research():
    items = await db.research.find({"published": True}).sort("created_at", -1).to_list(200)
    return [serialize(r) for r in items]


# ---------------------------------------------------------------------------
# Admin routes (protected)
# ---------------------------------------------------------------------------
@api_router.get("/admin/stats")
async def admin_stats(user: dict = Depends(get_current_user)):
    return {
        "leads": await db.leads.count_documents({}),
        "applications": await db.applications.count_documents({}),
        "subscribers": await db.newsletter.count_documents({}),
        "blog": await db.blog.count_documents({}),
        "research": await db.research.count_documents({}),
        "new_leads": await db.leads.count_documents({"status": "new"}),
    }


@api_router.get("/admin/leads")
async def admin_leads(user: dict = Depends(get_current_user)):
    leads = await db.leads.find().sort("created_at", -1).to_list(1000)
    return [serialize(item) for item in leads]


@api_router.patch("/admin/leads/{lead_id}")
async def update_lead(lead_id: str, status: str = Form(...), user: dict = Depends(get_current_user)):
    await db.leads.update_one({"_id": ObjectId(lead_id)}, {"$set": {"status": status}})
    return {"message": "Updated"}


@api_router.delete("/admin/leads/{lead_id}")
async def delete_lead(lead_id: str, user: dict = Depends(get_current_user)):
    await db.leads.delete_one({"_id": ObjectId(lead_id)})
    return {"message": "Deleted"}


@api_router.get("/admin/applications")
async def admin_applications(user: dict = Depends(get_current_user)):
    apps = await db.applications.find().sort("created_at", -1).to_list(1000)
    out = []
    for a in apps:
        a = serialize(a)
        a.pop("resume_data", None)
        a["has_resume"] = bool(a.get("resume_filename"))
        out.append(a)
    return out


@api_router.get("/admin/applications/{app_id}/resume")
async def download_resume(app_id: str, user: dict = Depends(get_current_user)):
    app_doc = await db.applications.find_one({"_id": ObjectId(app_id)})
    if not app_doc or not app_doc.get("resume_data"):
        raise HTTPException(status_code=404, detail="Resume not found")
    content = base64.b64decode(app_doc["resume_data"])
    return Response(
        content=content,
        media_type=app_doc.get("resume_content_type", "application/octet-stream"),
        headers={"Content-Disposition": f'attachment; filename="{app_doc.get("resume_filename", "resume")}"'},
    )


@api_router.get("/admin/subscribers")
async def admin_subscribers(user: dict = Depends(get_current_user)):
    subs = await db.newsletter.find().sort("created_at", -1).to_list(5000)
    return [serialize(s) for s in subs]


# ---- Blog CRUD ----
@api_router.get("/admin/blog")
async def admin_blog(user: dict = Depends(get_current_user)):
    posts = await db.blog.find().sort("created_at", -1).to_list(500)
    return [serialize(p) for p in posts]


@api_router.post("/admin/blog")
async def create_blog(data: BlogInput, user: dict = Depends(get_current_user)):
    doc = data.model_dump()
    doc["slug"] = slugify(data.title)
    doc["created_at"] = now_utc().isoformat()
    result = await db.blog.insert_one(doc)
    return serialize(await db.blog.find_one({"_id": result.inserted_id}))


@api_router.put("/admin/blog/{post_id}")
async def update_blog(post_id: str, data: BlogInput, user: dict = Depends(get_current_user)):
    doc = data.model_dump()
    doc["slug"] = slugify(data.title)
    await db.blog.update_one({"_id": ObjectId(post_id)}, {"$set": doc})
    return serialize(await db.blog.find_one({"_id": ObjectId(post_id)}))


@api_router.delete("/admin/blog/{post_id}")
async def delete_blog(post_id: str, user: dict = Depends(get_current_user)):
    await db.blog.delete_one({"_id": ObjectId(post_id)})
    return {"message": "Deleted"}


# ---- Research CRUD ----
@api_router.get("/admin/research")
async def admin_research(user: dict = Depends(get_current_user)):
    items = await db.research.find().sort("created_at", -1).to_list(500)
    return [serialize(r) for r in items]


@api_router.post("/admin/research")
async def create_research(data: ResearchInput, user: dict = Depends(get_current_user)):
    doc = data.model_dump()
    doc["created_at"] = now_utc().isoformat()
    result = await db.research.insert_one(doc)
    return serialize(await db.research.find_one({"_id": result.inserted_id}))


@api_router.put("/admin/research/{item_id}")
async def update_research(item_id: str, data: ResearchInput, user: dict = Depends(get_current_user)):
    await db.research.update_one({"_id": ObjectId(item_id)}, {"$set": data.model_dump()})
    return serialize(await db.research.find_one({"_id": ObjectId(item_id)}))


@api_router.delete("/admin/research/{item_id}")
async def delete_research(item_id: str, user: dict = Depends(get_current_user)):
    await db.research.delete_one({"_id": ObjectId(item_id)})
    return {"message": "Deleted"}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Startup: seed admin + indexes + sample content
# ---------------------------------------------------------------------------
@app.on_event("startup")
async def on_startup():
    await db.users.create_index("email", unique=True)
    await db.newsletter.create_index("email", unique=True)
    await db.blog.create_index("slug")

    admin_email = os.environ["ADMIN_EMAIL"].lower()
    admin_password = os.environ["ADMIN_PASSWORD"]
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Tevel Admin",
            "role": "admin",
            "created_at": now_utc(),
        })
        logger.info("Seeded admin user")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})

    await seed_content()


async def seed_content():
    if await db.blog.count_documents({}) == 0:
        posts = [
            {
                "title": "What the DPDP Act Means for Your Organisation",
                "category": "Regulatory & Compliance Updates",
                "excerpt": "A plain-language breakdown of India's Digital Personal Data Protection Act and the steps to take before the rules are notified.",
                "content": "The Digital Personal Data Protection (DPDP) Act reshapes how Indian organisations must handle personal data. In this guide our GRC practitioners break down Data Fiduciary obligations, consent management, breach notification timelines, and a practical readiness checklist you can act on today.\n\nStart with data flow mapping. You cannot protect what you cannot see. Document where personal data enters your systems, where it is stored, who has access, and where it flows to third parties.",
                "author": "GRC Practice, Tevel Cyber Corps",
                "cover_image": "https://images.pexels.com/photos/5483147/pexels-photo-5483147.jpeg",
                "published": True,
            },
            {
                "title": "Five OWASP API Top 10 Vulnerabilities We Find in Almost Every Engagement",
                "category": "Practitioner Guides",
                "excerpt": "From broken object level authorisation to excessive data exposure, these API flaws show up again and again. Here is how we find and fix them.",
                "content": "APIs are the connective tissue of modern applications and the fastest-growing attack surface. Across hundreds of assessments, five OWASP API Top 10 issues appear repeatedly: BOLA, broken authentication, excessive data exposure, lack of rate limiting, and mass assignment.\n\nBOLA (Broken Object Level Authorization) is the single most common and most damaging. Test every object reference against a lower-privileged token.",
                "author": "Application Security Team",
                "cover_image": "https://images.pexels.com/photos/17194838/pexels-photo-17194838.jpeg",
                "published": True,
            },
            {
                "title": "The State of Ransomware in India — Key Observations from Our SOC",
                "category": "Threat Intelligence",
                "excerpt": "Initial access vectors, dwell times, and sector targeting patterns observed across our managed SOC engagements.",
                "content": "Ransomware operators continue to evolve. Drawing on real SOC and incident response engagement data, we examine the initial access vectors most commonly exploited against Indian organisations, typical attacker dwell time, and the sectors under heaviest pressure.\n\nPhishing and exposed remote access remain the top two initial access vectors. Multi-factor authentication and disciplined patch management still stop the majority of intrusions before they begin.",
                "author": "SOC & IR Team",
                "cover_image": "https://images.pexels.com/photos/2036656/pexels-photo-2036656.jpeg",
                "published": True,
            },
            {
                "title": "Red Team vs Penetration Test — Which One Does Your Organisation Need?",
                "category": "Practitioner Guides",
                "excerpt": "They are not the same thing. Understanding the difference will save you budget and give you the assurance you actually need.",
                "content": "A penetration test answers: where are the vulnerabilities? A red team engagement answers: can our people, processes, and tools actually stop a determined adversary? Both are valuable, but they serve different maturity levels.\n\nIf you have never had a security assessment, start with a penetration test. If your defences are mature and you want to validate detection and response, commission a red team.",
                "author": "Offensive Security Team",
                "cover_image": "https://images.pexels.com/photos/1181320/pexels-photo-1181320.jpeg",
                "published": True,
            },
        ]
        for p in posts:
            p["slug"] = slugify(p["title"])
            p["created_at"] = now_utc().isoformat()
        await db.blog.insert_many(posts)
        logger.info("Seeded blog posts")

    if await db.research.count_documents({}) == 0:
        research = [
            {
                "title": "India Threat Landscape Report 2026",
                "type": "Threat Landscape Report",
                "summary": "Annual assessment of the top threats facing Indian organisations — ransomware trends, initial access vectors, sector targeting, and regulatory developments. Written from SOC and IR engagement data.",
                "content": "",
                "author": "Tevel Research",
                "published": True,
            },
            {
                "title": "MITRE ATT&CK Coverage Gaps in Indian Enterprise SOCs",
                "type": "Technical Research Paper",
                "summary": "Deep-dive technical analysis of detection coverage gaps observed across managed SOC engagements, mapped to the MITRE ATT&CK framework.",
                "content": "",
                "author": "Tevel Research",
                "published": True,
            },
            {
                "title": "DPDP Act: Implementation Challenges for Data Fiduciaries",
                "type": "Regulatory Guidance & Commentary",
                "summary": "Practical analysis of DPDP Act implementation challenges across Indian industry sectors, with a readiness roadmap for Data Fiduciaries.",
                "content": "",
                "author": "GRC Practice",
                "published": True,
            },
        ]
        for r in research:
            r["created_at"] = now_utc().isoformat()
        await db.research.insert_many(research)
        logger.info("Seeded research")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
