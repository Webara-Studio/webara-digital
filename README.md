# Webara Digital

Webara Digital builds websites and web apps for Ghanaian businesses and international clients. Scoped launch websites start from GHS 4,000; web apps from GHS 8,000; website audits from GHS 5,000; care plans from GHS 1,000/month. Prices are starting points subject to an agreed scope.

Primary site: https://websites.webarastudio.com/
GitHub Pages mirror: https://webara-studio.github.io/webara-digital/

## What's in this repo
- `index.html` — Webara Digital homepage and core offer
- `web-design-ghana.html`, `app-development-ghana.html`, `website-cost-ghana.html` — Ghana service and pricing guides
- `privacy.html` and `terms.html` — public legal pages
- `styles.css` and `assets/` — shared design system and site imagery
- `scripts/build-static.mjs` — creates the allowlisted `dist/` public-site artifact
- `.github/workflows/pages.yml` and `vercel.json` — GitHub Pages and Vercel deployment configuration

## Features
- Responsive Webara Studio visual system with charcoal/slate foundations, gold CTA accents and Montserrat/Lato typography.
- Canonical metadata, social-preview metadata, JSON-LD and a sitemap for the public Ghana service pages.
- The public build excludes PDF files; the source PDF remains in the GitHub repository and is not copied into `dist/`.

## How to edit
Everything is plain HTML + CSS with a small Node.js copy script for deployment. Edit the page HTML and shared `styles.css`:
- **Colours / fonts:** change the values in the `:root` block at the top of `styles.css`.
- **Words:** edit the relevant HTML page.
- **Pricing:** keep the homepage, Ghana cost guide, terms and partner wording aligned.
- **Public artifact:** run `node scripts/build-static.mjs`; it cleans and rebuilds `dist/`, copying approved site files and non-PDF assets only.

## Public offer
- Scoped launch website: from GHS 4,000 (up to five pages and listed launch inclusions; larger work quoted after scoping).
- Web app development: from GHS 8,000, subject to scope.
- Website audit: from GHS 5,000, for existing sites.
- Care plan: from GHS 1,000/month, subject to agreed coverage.
- Partner referral: GHS 500 per qualifying launch website sale; eligible add-on commission is 20% under written partner terms. Add-on eligibility and duration must be confirmed before external partner copy ships.

## Deploy
The production site is `https://websites.webarastudio.com/`. A push to `main` builds the allowlisted `dist/` output for Vercel and the GitHub Pages mirror. Verify the Vercel deployment, GitHub Pages workflow and live canonical URLs after each production push; do not treat a successful source push as proof of deployment.
