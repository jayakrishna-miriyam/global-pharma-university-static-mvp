# Build Phases for Global Pharma University

## Phase 1 — Static MVP

Goal: Validate design, content architecture, core UX, learner interest, and topic fit.

Included in current package:

- Homepage
- Course catalog
- Course details
- Quizzes
- Certificates
- Guides/templates
- Book page
- Posts
- Demos
- Games
- Learner dashboard
- Admin demo dashboard

Test checklist:

- Open homepage on desktop/mobile
- Search/filter courses
- Enroll in a course
- Create student account
- Take quiz and generate certificate
- View certificate in dashboard
- Try all demos and games

## Phase 2 — Real LMS Backend

Goal: Replace browser-only storage with database-backed accounts and learning records.

Recommended stack:

- Frontend: Next.js or React/Vite
- Backend: Supabase or FastAPI/Django
- Database: PostgreSQL
- Auth: Supabase Auth, Firebase Auth, Auth0, or custom OAuth/SAML-ready auth
- Storage: S3-compatible bucket for videos, PDFs, templates, and images

Features:

- User profiles
- Course enrollment records
- Quiz attempt history
- Certificate verification page
- Admin content management
- Instructor dashboard
- Corporate training matrix

## Phase 3 — Commerce & Certification Revenue

Goal: Monetize courses and certifications.

Features:

- Stripe checkout
- Course bundles
- Subscriptions
- Corporate seat licensing
- Coupons/referrals
- Certificate expiry and renewal
- Email automation

## Phase 4 — Enterprise Compliance Layer

Goal: Sell to regulated companies needing controlled training records.

Features:

- Audit logs
- Admin approval workflows
- Training assignment matrix
- Periodic review workflow
- Record retention policy
- Validated LMS documentation package
- Disaster recovery evidence
- SSO/SAML
