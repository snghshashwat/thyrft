# Deploying THRYFT To Vercel

## 1) Prerequisites

- GitHub account
- Vercel account
- Project pushed to a GitHub repository

## 2) Push Project To GitHub

1. Create a new repository on GitHub.
2. In your local project:

```bash
git init
git add .
git commit -m "Initial THRYFT release"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## 3) Import Into Vercel

1. Go to Vercel Dashboard.
2. Click `Add New...` -> `Project`.
3. Select your GitHub repository.
4. Framework preset should auto-detect as `Next.js`.
5. Build command: `next build` (default)
6. Output directory: `.next` (default)
7. Click `Deploy`.

## 4) Backend Requirement

- This app currently uses static/mock data (`src/lib/mock-data.ts`) and client state.
- You do **not** need a separate backend to deploy the current version.
- You can deploy directly to Vercel after pushing to GitHub.

## 5) Security Hardening Included

The app already includes production-safe headers in `next.config.ts`:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restrictions
- `Cross-Origin-Opener-Policy: same-origin`
- `X-Powered-By` header disabled

## 6) Post-Deploy Checklist

- Verify home page video loads and fallback works.
- Verify product page images and suggested products render.
- Verify mobile navbar burger opens and navigation works.
- Verify Shop dropdown links filter products by URL params.

## 7) Optional Next Steps For Stronger Security

- Add authentication provider (Clerk/Auth.js/Firebase Auth)
- Move cart/wishlist to a server-side database
- Add rate limiting if APIs are introduced
- Add server-side validation for all user-input endpoints
