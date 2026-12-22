# Security review · 17–18 December 2026

Scope covers the local GitHub checkout at 1ab1afc plus this candidate. Defensive source review and local tests only. No account penetration test, hosted configuration review or production scan.

| Priority | Finding and action | Status |
| --- | --- | --- |
| High | Automatic Instagram profile contact could disclose visitor data on scroll. Replaced it with a local preview and an explicit gallery load. Reel players already load by action. | Fixed in code. Verify provider cookies on the final origin. |
| Medium | The previous CSP lacked framing protection and allowed unnecessary execution capabilities. Added frame-ancestors none, DENY, nosniff, restricted permissions, no forms or objects, local scripts and an Instagram-only frame source. | Fixed. Inline styles remain necessary for motion. Denying framing requires standalone hosting. |
| Medium | Unknown catalogue IDs returned a success page. Build now emits a route allowlist, actual 404s and a recovery link. Write methods return 405. | Fixed. Tested all 42 pages, unavailable routes and former admin endpoints. |
| Medium | Host, DNS, TLS, rate limits, availability protection, backups, logs and staff access controls are outside the application. | Pending operator verification. Apply least privilege, MFA, edge request limits, security alerts and retention limits. |
| Medium | The engine is a prebuilt dependency without a reproducible manifest. | Verify exact bundle provenance, licence and patch process before launch. |
| Low | Images may remain cached for one day. | Use new filenames and purge caches when replacing or withdrawing media. |

The worker reads bundled bytes from a fixed map. There are no customer inputs, form handlers, sessions, auth cookies, upload routes, database calls, server-side external fetches or dynamic file reads based on user paths. There is no application CORS grant. Maintain origin isolation. HTML assembly relies on trusted local content, escaped copy and restricted catalogue IDs. Require code review for new URLs, inline styles, media metadata or template edits. No content from an untrusted CMS should be inserted.

The single baseline commit was checked for selected credential signatures. No matching secret was found. No environment file, private key or Git data belongs in the release archive. Repository rules, collaborator scopes and host secrets remain unverified. Rotate any exposed credential immediately and review access history.

The package manifest declares no npm dependencies. No lockfile or TypeScript toolchain exists. A registry advisory check returned HTTP 200 with no entries for the local GSAP 3.15.1, Motion, motion-dom and framer-motion 15.0.3, and motion-utils 15.0.0 candidates. GSAP 3.15.1 is identifiable in engine.js. The query cannot attest to every bundled module or exclude vulnerabilities. Recreate a reviewed, pinned build of the vendor bundle before the next dependency update.

Response headers are tested locally. Production-only HSTS requires a working HTTPS origin. Do not add subdomain coverage or preload until all affected services are verified. No hosted WAF, certificate, OAuth, infrastructure or recovery guarantees are made.

## Hardening update · 19 December 2026

| Priority | Finding and action | Status |
| --- | --- | --- |
| Medium | Instagram profile and Reel iframes ran without a sandbox. Both now use `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"`, so embeds cannot navigate the site or open forms. | Fixed. Verify live playback on the final origin. |
| Medium | No cross-origin isolation headers. Added `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-site` (blocks hotlinking of photos from other sites) and `X-Permitted-Cross-Domain-Policies: none`. | Fixed. |
| Low | CSP tightened: `style-src-elem 'self'` blocks injected style elements, while inline style attributes stay allowed for motion. Explicit `media-src`, `font-src`, `worker-src 'none'` and `manifest-src` directives added. Production builds add `upgrade-insecure-requests`. Permissions-Policy denies more device APIs. | Fixed. No CSP violations in Chromium across all page types. |
| Low | The worker inserted titles with string replacement patterns, so a `$` in catalogue copy could corrupt metadata. Escaping did not cover `'` or `>`. Function replacements and full escaping are now used. | Fixed. |
| Low | Some catalogue IDs, labels and notices were placed into HTML without escaping. All are now escaped, and the WhatsApp number is reduced to digits only. | Fixed (defence in depth, data is static). |
| Low | 405 responses had no `Allow` header. | Fixed. |

A sixth automated test covers these headers, path traversal attempts, the 405 response, embed sandboxing and the safe replacement pattern. Images were checked for EXIF, XMP and GPS metadata and none was found. HSTS stays at six months without `includeSubDomains` or preload, as above. Hosting-side controls (TLS, rate limits, WAF, access, logs) still need operator verification.
