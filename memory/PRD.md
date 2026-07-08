# Tevel Cyber Corps — Product Requirements Document

## Problem Statement
Build a production enterprise cybersecurity website for "Tevel Cyber Corps" (full-spectrum
cybersecurity research, products & training company, Chennai, est. 2014) from a detailed
content blueprint (v3.0). Stack: React + FastAPI + MongoDB.

## User Choices
- Dark enterprise theme: Deep Navy #061A2E, Charcoal #111827, Electric Blue #0F75BC, Cyan #00D4FF
- Fonts: Space Grotesk (headings) + Inter (body), JetBrains Mono (technical)
- Glassmorphism cards, subtle glow, smooth motion, no purple gradients
- All ~13 pages + admin CMS. Forms stored in DB (no live email yet). Provided logo.

## Architecture
- Backend: /app/backend/server.py — FastAPI, JWT admin auth (bcrypt), Motor/MongoDB.
- Frontend: React Router, Framer Motion, shadcn/ui, Tailwind. Content in /src/data/*.
- Admin panel: /admin (JWT, localStorage token). Public site under Layout.

## Personas
- Enterprise CISOs/IT leaders evaluating security services (primary lead source)
- Job seekers (careers), learners (products/certs), admin/marketing (CMS)

## Implemented (Dec 2025) — MVP complete
- Home (hero, trust strip, animated stats, products, pillars, testimonials, CTA)
- Products (Vaanaraa, CyberBay, FortressQuotient) with sticky sub-nav
- Managed Security, Specialised Services, GRC, Assessment Solutions (process pipelines)
- Certifications (CRAFT, Cyber Medallion, Training, Faculty), Industries, Success Story
- Research (DB), Blog list + detail + category filter (DB), Careers (resume upload), Contact (lead form)
- Footer newsletter subscribe; Legal pages
- Admin: login, dashboard stats, leads (status/delete), applications (resume download),
  subscribers, blog CRUD, research CRUD
- Mega-menu nav, mobile sheet nav, seeded admin + sample blog/research
- Tested: 100% backend (19/19 pytest) + 100% frontend e2e flows

## Prioritized Backlog
- P1: Live email notifications (Resend/SendGrid) for lead & career submissions
- P1: Faculty & team real profiles/photos before launch; real research download files
- P2: Blog rich-text editor + images; SEO metadata per page; sitemap
- P2: Object storage (GridFS/S3) for resumes at scale; move CORS to explicit origins
- P2: Product deep-dive/demo request pages; case study detail pages

## Credentials
- Admin: admin@tevelcyber.com / TevelAdmin@2026 (see test_credentials.md)
