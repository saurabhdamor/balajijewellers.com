# Balaji Jewellers · Rajkot

Read-only jewellery showcase with 24 client-supplied photographs selected from 143 files, with a local catalogue and optional Instagram embeds. No orders, payments, admin panel, database or customer forms.

## Run locally

Use Node.js 22.23 or compatible with npm. No package installation or secrets are required. Run `npm start` or double-click Start.bat. Visit http://127.0.0.1:4173 and stop with Ctrl+C. PORT changes the loopback port. Restart after edits.

## Build and test

Run `npm test`, `npm run build` and `npm run validate`. Build output is dist/server/index.js, a self-contained ESM Fetch worker. Default builds prevent indexing. PUBLIC_ORIGIN enables production SEO and HSTS only with an approved HTTPS origin. See DEPLOYMENT.md.

## Maintain

- public/app.js and style.css control navigation, photography, galleries and motion. public/engine.js contains bundled animation libraries. public/data.js is the catalogue. public/policies.js holds notices and legal text.
- public/media contains the images and fonts. PHOTOS.md records sources. ASSET_LICENSE_REGISTER.md records permission gaps.
- worker/index.js handles routing, metadata, caching and security headers. scripts contains the build, local server, validation and regression checks.
- Review PRODUCTION_READINESS_REPORT.md, LEGAL_COMPLIANCE_REVIEW.md, SECURITY_AUDIT.md and CLIENT_APPROVAL_CHECKLIST.md before release. See CLIENT_HANDOVER.md for ownership and maintenance.

Enquire Now opens a WhatsApp draft with the product name. Chat on WhatsApp opens a general enquiry. Maintain brand.whatsapp in public/data.js using the international number in digits only. No message is automatically sent.
