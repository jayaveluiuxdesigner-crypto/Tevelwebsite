"""Comprehensive backend tests for Tevel Cyber Corps API."""
import io
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/") or \
    open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].split("\n")[0].strip().rstrip("/")

ADMIN_EMAIL = "admin@tevelcyber.com"
ADMIN_PASSWORD = "TevelAdmin@2026"


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def token(api):
    r = api.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "access_token" in data
    assert data["user"]["email"] == ADMIN_EMAIL
    return data["access_token"]


@pytest.fixture(scope="session")
def admin_headers(token):
    return {"Authorization": f"Bearer {token}"}


# ---------------- Health / root ----------------
def test_api_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert "message" in r.json()


# ---------------- Auth ----------------
def test_login_invalid(api):
    r = api.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
    assert r.status_code == 401


def test_me_requires_auth(api):
    r = api.get(f"{BASE_URL}/api/auth/me")
    assert r.status_code == 401


def test_me_with_token(api, admin_headers):
    r = api.get(f"{BASE_URL}/api/auth/me", headers=admin_headers)
    assert r.status_code == 200
    assert r.json()["email"] == ADMIN_EMAIL


# ---------------- Public leads ----------------
def test_create_lead_and_view_in_admin(api, admin_headers):
    email = f"test_{uuid.uuid4().hex[:6]}@example.com"
    payload = {"name": "TEST Lead", "email": email, "interest": "Managed Security",
               "message": "Please contact me for a security assessment.", "company": "TEST Co", "phone": "555"}
    r = api.post(f"{BASE_URL}/api/leads", json=payload)
    assert r.status_code == 200, r.text
    lead_id = r.json()["id"]
    assert lead_id

    # Verify via admin list
    r = api.get(f"{BASE_URL}/api/admin/leads", headers=admin_headers)
    assert r.status_code == 200
    ids = [l["id"] for l in r.json()]
    assert lead_id in ids

    # Update status via form (override Content-Type by using bare requests)
    r = requests.patch(f"{BASE_URL}/api/admin/leads/{lead_id}", data={"status": "contacted"},
                       headers=admin_headers)
    assert r.status_code == 200, r.text

    # Delete
    r = api.delete(f"{BASE_URL}/api/admin/leads/{lead_id}", headers=admin_headers)
    assert r.status_code == 200


# ---------------- Newsletter ----------------
def test_newsletter_subscribe(api):
    email = f"news_{uuid.uuid4().hex[:6]}@example.com"
    r = api.post(f"{BASE_URL}/api/newsletter", json={"email": email})
    assert r.status_code == 200
    assert "Subscribed" in r.json()["message"] or "subscribed" in r.json()["message"].lower()

    # Duplicate
    r2 = api.post(f"{BASE_URL}/api/newsletter", json={"email": email})
    assert r2.status_code == 200
    assert "already" in r2.json()["message"].lower()


# ---------------- Careers ----------------
def test_career_application_with_resume(api, admin_headers):
    files = {"resume": ("test_resume.pdf", io.BytesIO(b"%PDF-1.4 test resume content"), "application/pdf")}
    data = {"name": "TEST Applicant", "email": f"app_{uuid.uuid4().hex[:6]}@example.com",
            "phone": "12345", "role": "SOC Analyst", "cover_letter": "Interested"}
    r = requests.post(f"{BASE_URL}/api/careers/apply", data=data, files=files)
    assert r.status_code == 200, r.text
    app_id = r.json()["id"]

    # Verify shows up in admin
    r = api.get(f"{BASE_URL}/api/admin/applications", headers=admin_headers)
    assert r.status_code == 200
    matched = [a for a in r.json() if a["id"] == app_id]
    assert matched and matched[0]["has_resume"] is True

    # Download resume
    r = api.get(f"{BASE_URL}/api/admin/applications/{app_id}/resume", headers=admin_headers)
    assert r.status_code == 200
    assert r.headers.get("content-type", "").startswith("application/pdf")


# ---------------- Blog ----------------
def test_public_blog_list_and_filter(api):
    r = api.get(f"{BASE_URL}/api/blog")
    assert r.status_code == 200
    posts = r.json()
    assert isinstance(posts, list) and len(posts) >= 1
    slug = posts[0]["slug"]

    # Fetch by slug
    r2 = api.get(f"{BASE_URL}/api/blog/{slug}")
    assert r2.status_code == 200
    assert r2.json()["slug"] == slug

    # Category filter
    cat = posts[0]["category"]
    r3 = api.get(f"{BASE_URL}/api/blog", params={"category": cat})
    assert r3.status_code == 200
    assert all(p["category"] == cat for p in r3.json())


def test_admin_blog_crud(api, admin_headers):
    title = f"TEST Post {uuid.uuid4().hex[:6]}"
    payload = {"title": title, "category": "Threat Intelligence", "excerpt": "x", "content": "y",
               "author": "Tester", "published": True}
    r = requests.post(f"{BASE_URL}/api/admin/blog", json=payload, headers=admin_headers)
    assert r.status_code == 200, r.text
    post = r.json()
    post_id = post["id"]
    slug = post["slug"]

    # Update
    payload["title"] = title + " Updated"
    r = requests.put(f"{BASE_URL}/api/admin/blog/{post_id}", json=payload, headers=admin_headers)
    assert r.status_code == 200
    assert "updated" in r.json()["title"].lower()

    # Verify visible publicly (published True)
    r = api.get(f"{BASE_URL}/api/blog/{r.json()['slug']}")
    assert r.status_code == 200

    # Delete
    r = requests.delete(f"{BASE_URL}/api/admin/blog/{post_id}", headers=admin_headers)
    assert r.status_code == 200


# ---------------- Research ----------------
def test_public_research(api):
    r = api.get(f"{BASE_URL}/api/research")
    assert r.status_code == 200
    assert isinstance(r.json(), list) and len(r.json()) >= 1


def test_admin_research_crud(api, admin_headers):
    payload = {"title": f"TEST Research {uuid.uuid4().hex[:6]}", "type": "Threat Landscape Report",
               "summary": "s", "content": "", "author": "Tester", "published": True}
    r = requests.post(f"{BASE_URL}/api/admin/research", json=payload, headers=admin_headers)
    assert r.status_code == 200, r.text
    rid = r.json()["id"]

    payload["title"] += " v2"
    r = requests.put(f"{BASE_URL}/api/admin/research/{rid}", json=payload, headers=admin_headers)
    assert r.status_code == 200

    r = requests.delete(f"{BASE_URL}/api/admin/research/{rid}", headers=admin_headers)
    assert r.status_code == 200


# ---------------- Admin protected ----------------
@pytest.mark.parametrize("path", [
    "/api/admin/stats",
    "/api/admin/leads",
    "/api/admin/applications",
    "/api/admin/subscribers",
    "/api/admin/blog",
    "/api/admin/research",
])
def test_admin_requires_auth(api, path):
    r = api.get(f"{BASE_URL}{path}")
    assert r.status_code == 401, f"{path} did not return 401"


def test_admin_stats(api, admin_headers):
    r = api.get(f"{BASE_URL}/api/admin/stats", headers=admin_headers)
    assert r.status_code == 200
    data = r.json()
    for k in ["leads", "applications", "subscribers", "blog", "research", "new_leads"]:
        assert k in data
        assert isinstance(data[k], int)


def test_admin_subscribers(api, admin_headers):
    r = api.get(f"{BASE_URL}/api/admin/subscribers", headers=admin_headers)
    assert r.status_code == 200
    assert isinstance(r.json(), list)
