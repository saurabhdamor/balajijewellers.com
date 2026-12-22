# Balaji Jewellers · Pre-production review

**18 December 2026 · READY FOR STAGING ONLY**

The local candidate is based on private GitHub commit 1ab1afc. No remote push, public deployment, domain change, account transfer or hosting purchase was performed during this audit.

## Release decision

- **Critical before publication** — obtain commercial clearance for photography, stage artwork, brand use, embeds and music. No adverse ownership finding is implied. Remove or substitute any material that cannot be cleared.
- **High** — confirm operator details, imagery, jewellery claims and rights contacts. Obtain qualified review of developer protections, privacy arrangements, statutory duties and venue. The site has no contract acceptance mechanism. Do not assume public terms create an enforceable visitor indemnity.
- **High** — select an approved commercial host, verify limits, privacy terms, TLS, redirects and DNS rollback. Live provider configuration remains untested.
- **Medium** — finish browser, device, accessibility, animation, licence and third-party playback checks. Review old links before moving domains. Previous design URLs should not be silently mapped to different jewellery.
- **Low** — confirm contributor credit links and optimise media further against hosted measurements if necessary.

## Photography and legal changes

Reviewed 143 items in the supplied Google Drive folder. Selected 24 photographs including three red-velvet hero displays, product and editorial photography, category and film covers. The 15 catalogue entries include both individual pieces and groups. Names are descriptive. There are seven collections. No jewellery was generated or redrawn. The 19 earlier website images and 16 Instagram crops are absent from the new package. The brand logo, three client showroom images, environmental stage layers and five linked Reels remain. The new Signature Edit replaces the local Instagram screenshot edit. The navigation uses Pendants in place of the unverified Diamonds category.

The later visual-representation paragraph supersedes the first version. See [client approval](CLIENT_APPROVAL_CHECKLIST.md) for exact wording. Full text and effects language appear in Terms. Short captions sit beneath product photos, the collection index, collection grids, the rotating selection and in the footer. The perspective exhibition has the effects note. No new legal page or popup was added.

## Evidence

| Audit category | Status | Issues found | Issues fixed | Remaining blockers |
| --- | --- | --- | --- | --- |
| Legal compliance | Review pending | Owner identity and enforceability unconfirmed | Official sources and issue analysis in LEGAL_COMPLIANCE_REVIEW.md | Counsel and owner approval |
| Privacy Policy | Draft | Missing hosting and embed explanation | Described network data, providers, contact, retention, rights and security | Verify actual host, logs and grievance process |
| Terms and Conditions | Draft | Minimal display language | 12 substantive sections plus showroom contact, including misuse, copyright, limitations and statutory remedies | Contract assent, authority, indemnity and venue |
| Jewellery-specific claims | Pending | Previous labels did not fit new shoot | Descriptive catalogue labels and disclosure wording | Compare each physical piece, approve classification and materials |
| Copyright and media rights | Pending | Source is not a licence | PHOTOS.md and ASSET_LICENSE_REGISTER.md | Commercial grants and subject permissions |
| Security | Local checks passed | Broad CSP and unknown routes | Restricted headers, frame protection, route allowlist and genuine 404s | Verify host and review SECURITY_AUDIT.md |
| Dependencies | Partial | Prebundled engine | Package and registry review, no advisory matches for queried versions | Exact bundle inventory |
| Functionality | Local pass | Old cards and image masks | 28 routes and media checked. Carousel, product zoom, legal navigation and showroom modal exercised | Manual external checks and full keyboard/touch flows |
| Responsive design | Chrome pass | Caption wrapping and layout risk | 63 page-width checks with no document overflow or clipped notices | Hardware and browser coverage |
| Accessibility | Partial | Repeated top headings and focus visibility | One main H1 in tested views, improved outline, warm 15–17 px minimum captions and reduced-motion checks | Screen readers, 200% zoom, captions and full keyboard audit |
| Performance | Lab sample | Unnecessary eager media and empty footer shift | Deferred offscreen covers and preloaded fonts. See measurements below | Field performance and network throttling |
| 3D animations | Partial | New silhouettes needed | CSS masks and detail positions matched to new files. All three hero slides reviewed | Low-power hardware and sustained frame rates |
| Instagram integration | Partial | Automatic third-party requests | Explicit profile load, Reel launch notice and direct links | Live sound, playback, privacy and permissions |
| SEO | Configured locally | Missing sitemap, canonical and metadata | Origin-controlled indexing, route titles, descriptions, sitemap, sharing metadata | Approved host, final social previews and crawl tests |
| Production build | Local pass | Build relied on old filenames | Worker validation and production-mode tests on a reserved test origin | Provider deployment smoke test |
| Hosting readiness | Pending | No approved public host | Deployment and recovery procedure drafted | Plan, access, TLS and commercial terms |
| Domain readiness | Pending | Existing website must remain available | Cutover instructions and email precautions | Registrar approval, DNS and rollback verification |
| Client handover | Draft ready | No release acceptance | Runbook and approval record supplied | Named owners, approval and support agreement |

## Tests and limitations

- Node 22.23.0. Built and validated a self-contained ES module with 53 packaged files, about 7.98 MB raw. Four automated tests cover media provenance, removal of write and staff paths, route and header behaviour, catalogue relationships and exact policy/checklist text. Staging and production-mode tests used the same source. The production test origin was deliberately non-routable. No install, lint or TypeScript command is required by this JavaScript project.
- Chrome 159.0.8154.60. Checked home, Terms, Privacy, collection index, Signature collection and two product views at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. The test served worker responses through Playwright with external network calls isolated. The local HTTP server was also exercised with normal motion, page transitions, footer navigation and the showroom viewer. At 1440 × 920 the first collection began at y=920. The short caption colour #dbc49f against #43131b computes to about 9.2 to 1 before compositing.
- One isolated Chrome homepage sample with reduced motion recorded 1,248 ms largest contentful paint, 0 cumulative layout shift and 3,921,893 resource transfer bytes. These are preliminary navigation observations, not field Web Vitals, a Lighthouse score or a speed guarantee. No INP or device GPU profile was established.
- Chrome recorded zero third-party loads before interaction and one attempted request after selecting the Instagram gallery. Direct HTTP probes for five Reels, the profile and Maps returned 200. The two LinkedIn requests returned 999, so profile destinations require a human check. A successful HTTP response is not proof of media playback. Edge exited during automated startup. Safari, Firefox, Android Chrome and iOS Safari were not tested.
- The exact 24 Drive file links and pixel crops are in PHOTOS.md. Seven collections and 15 product pages are generated from a single registry. No original Drive files were edited. Additional client marks, staging textures and external media must be reviewed independently of catalogue provenance.

## Files changed

Public application, catalogue, styles, index and policy module in public/, the media selection in public/media/, scripts/build.mjs, scripts/test.mjs, worker/index.js and the source, release, security, compliance, handover and approval documents in the project root. Production launch remains a separate decision.
WhatsApp update, 18 December 2026 — The showroom and footer offer WhatsApp chat and each product page offers a named enquiry. A fifth automated check covers the destination and absence of email links. Live delivery must be verified by the owner.
