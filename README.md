# Global Pharma University — Deployable Website MVP

A modern, static, no-build single-page website for a pharma / biotech / medical-device learning platform. It is inspired by the information architecture of Part11Compliance.com but uses original design, content structure, branding, and product architecture.

## What is included

- Public homepage with modern corporate UI
- Course catalog with filters and course detail pages
- Certification quiz center
- Certificate generation after passing quizzes
- Learner login, signup, dashboard, enrollments, and saved certificates using browser localStorage
- Demo admin dashboard using seeded admin credentials
- Guides and professional templates
- Book landing page
- Interactive demos
- Educational posts
- Compliance mini-games
- Phased roadmap for building and testing
- Zero external dependencies

## Demo Credentials

Admin demo:

- Email: `admin@gpu.com`
- Password: `Admin@123`

Students can be created from the Sign Up page.

## Local Preview

Because the app is a static site, you can run it with any local web server.

### Option 1: Python

```bash
cd global-pharma-university-website
python3 -m http.server 8080
```

Open:

```text
http://localhost:8080
```

### Option 2: Node static server

```bash
npx serve .
```

## Deploy to Vercel

1. Create a GitHub repository.
2. Upload all files in this folder.
3. Go to Vercel and choose **New Project**.
4. Import the GitHub repo.
5. Framework preset: **Other** or **Static Site**.
6. Build command: leave blank.
7. Output directory: leave blank or use `.`.
8. Deploy.

Because this website uses hash routing (`#courses`, `#quiz/q-gmp`), no special SPA rewrite rule is required.

## Deploy to Netlify

1. Drag and drop this folder into Netlify Deploys, or connect a GitHub repo.
2. Build command: leave blank.
3. Publish directory: `.`
4. Deploy.

## Deploy to GitHub Pages

1. Create a repository.
2. Add all files to the repository root.
3. Go to **Settings → Pages**.
4. Source: deploy from branch.
5. Branch: `main`, folder: `/root`.
6. Save.

## Important production note

This MVP uses browser `localStorage` for demo authentication, enrollments, and certificates. This is suitable for prototype testing only. For real users, replace it with a secure backend such as Supabase, Firebase, Django/FastAPI + PostgreSQL, or a full LMS backend.

For regulated-industry clients, production release should add:

- Real authentication and role-based access control
- Server-side certificate verification and QR codes
- Audit logs
- Training record retention
- Backup and restore controls
- CMS workflow and approvals
- Secure payment integration
- CSV documentation package for the platform itself
