# SUPRAGNA production audit - 9 December 2026

Validation record for `Adithya-king/supragna2k27-website`, based on main `fa377af29fe282046939bfae3439682ff9d49cc6`. Changes are prepared on `codex/production-reliability-audit`; final publication identifiers and deployment confirmation are reported after the Git workflow succeeds.

## Findings and fixes

| Issue | Root cause and correction |
| --- | --- |
| Navigation could wait indefinitely on the GLB or a decorative image | Route loading has a 12-second deadline, decoration a 3-second deadline, with 3.5-second closing and 4-second opening watchdogs. The authored transition remains when its resources and callbacks work. Optional requests may continue in the shared cache but cannot keep the route covered indefinitely. |
| Back/Forward could leave a stale transition or async callback | History changes invalidate request generations and remove pending covers. Stale async completions cannot navigate over the user's newer location. Rapid clicks during a cinematic transition remain guarded. |
| Plain Register links retained an old event/pass query | Full route identity includes an empty query string; same-page navigation now removes obsolete parameters as well as updating them. Existing valid event links retain their context. |
| Failed lazy chunks or render errors could blank a page | Root, route and decoration error boundaries contain render/effect failures. Route recovery provides Reload and Home. A failed lazy module requires a reload to retry the browser's rejected import cache; no unbounded automatic reload loop was added. |
| Canvas2D was assumed to exist in decorative code | A shared guarded context helper and component guards handle null or throwing contexts. Fire initialization handles a throwing WebGL context. Model/environment initialization releases resources on failure; a render failure signals the existing fallback. |
| Rotation could retain a portrait sprite sheet, and late decodes could overwrite a newer orientation | Re-select the existing orientation asset on resize and accept only the newest decode generation. Decode cache failures/timeouts can be retried. No sprite artwork, dimensions or normal timing was changed. |
| Repeated routes retained detached canvases/renderers | Heap snapshots traced retention through the cached GLTF parser to shared material dispose listeners. Use identical renderer-owned material copies and dispose them on release; geometry and decoded textures remain shared. Regression tests compare all serialized material values and verify independent disposal. |
| SEO still identified the former production domain | `src/site/siteConfig.ts` supplies the official origin, route catalogue and trailing-slash canonicals. Vite, React, crawler files, social metadata and retained legacy components use it. Query/hash parameters never enter canonical URLs. Contact email addresses were preserved; changing a website origin is not authorization to invent replacement mailboxes. |
| Schools overview lacked a static shell; workflow overwrote the noindex 404 | Generate `/schools/` and a dedicated noindex `404.html`, retain it in Actions, and generate sitemap/robots from the active catalogue. Apache rules now return an actual 404 for missing paths rather than rewriting every unknown path to a 200 homepage shell. |
| Logo waited for JavaScript before its first request | One homepage-only responsive preload starts the same selected image earlier. It uses the existing image sizes/srcset and low preload priority; the rendered image has high priority. No extra logo variant is downloaded in the measured run. See the scheduling trade-off below. |
| README and audit status were stale | Replace the template README, clearly label historical audits, and add the requested permanent authorized Git workflow to root `AGENTS.md`. |

## Preservation

The active original GLB is **4,690,572 bytes** (4.47 MiB). SHA-256 before and after:

`f4f7bd3aa4f2718ef37c211962ebff4e07ee59a718631b81a3a54d4a1b612839`

No GLB, texture, geometry, rig, bone, eye, claw, fang, material value, lighting parameter, DPR, frame budget, flight path or pose math was changed. No reduced-quality derivative exists in this change. Original artwork is retained. Dragon code changes cover exception recovery, failed-initialization cleanup and renderer-owned material disposal; the material values and shared texture references are identical. Normal fire rendering and animation timings are retained.

Official event data, CE schedules/venues, coordinators and fees are unchanged. No backend, database, auth or payment-verification service was introduced. No legacy asset was deleted: large archived models and historical helpers have references in maintenance scripts/tests, so age or file size did not justify removal.

## Domain, deployment and security

- Official origin: **https://supragna.in/**. DNS resolved to `162.241.123.34`; the serving host identifies as Apache. Chromium loads the festival successfully. Python HTTP requests received 406 ModSecurity responses; those were not treated as proof the public browser website was down.
- TLS verification succeeded for `supragna.in` / `*.supragna.in`, issued by Let's Encrypt YR1, valid 15 October 2026 through 13 January 2027 at inspection time.
- The official browser response supplied CSP (including `frame-ancestors 'none'`), HSTS, X-Frame-Options DENY, nosniff, strict-origin-when-cross-origin and camera/microphone/geolocation permissions restrictions. Those are observed response headers, not assumptions based on repository files.
- Before this change the official host still advertised `supragna2k27.in` in canonicals, robots and sitemap. Unknown routes returned HTTP 200 with a client-side noindex page: a soft 404.
- Repository Pages API reports `build_type=workflow`, no custom domain, HTTPS enforced, and the repository-prefixed URL. Actions variables were empty. The checked-in workflow uploads `dist/` to **GitHub Pages**, not Apache. There are no available Apache deployment credentials or workflow establishing an automatic relationship with the official host. Merging here must not be reported as publishing to `supragna.in`.
- GitHub Pages supplies HSTS and the built HTML supplies its supported meta CSP and referrer policy. Its response does not acquire `_headers` or `.htaccess` protections merely because those files are present. No unsupported header claim is made.
- Dependency audit and source/public/build secret scanning passed. Existing executable-inline/eval restrictions were retained. No new CSP exception, token, secret, public source map, unsafe HTML sink, open redirect, account or registration store was added. Existing external links use appropriate noreferrer/noopener behavior where opened in a new tab.

### Manual official-host publication

No DNS change or domain purchase is needed for the currently resolving official domain. An authorized host operator must confirm the Apache document root and its deployment source, build with the default root base (`SITE_BASE=/`, no repository Pages prefix), and publish the complete `dist/` output including generated directories, crawler files, `404.html` and `.htaccess`. Preserve existing server configuration and verify mod_rewrite/mod_headers support rather than replacing unrelated host settings.

After publication, verify root/assets MIME types, all direct routes and refreshes, `/schools/`, both registration modes, canonical/social/sitemap origin, actual response headers, and an unknown URL returning HTTP 404 plus noindex. Confirm the original GitHub Pages prefix still works independently. Host access or a confirmed deployment pipeline is required to carry out that publication; it is not implied by this repository's successful GitHub Actions run. No hosting/DNS setting was changed in this audit.

## CampX

| Pass | Fee | Approved destination |
| --- | --- | --- |
| One day | ₹300 | https://vrsec.campx.in/sahe/events/public/register/b-HCbDtPbE |
| Two days | ₹500 | https://vrsec.campx.in/sahe/events/public/register/c-xjQ0g6TR |

ZXing-C++ decoded both supplied QR images to exactly those destinations. The first jsQR attempt did not recognize the rounded finder artwork; this was decoder incompatibility, not evidence of an incorrect destination. The original images remain unchanged and automated checks compare their SHA-256 against the independently decoded fixtures in `campx-qr-verification.json`.

Both external destinations returned HTTP 200 and CampX titles in Chromium. Full registration/payment completion is not claimed: no details were submitted, no account changed, and no payment made. Mobile/desktop site checks verify the same approved outbound hrefs and fees. Event-of-interest context is validated locally and displayed before leaving for CampX; no undocumented event parameters are appended to CampX URLs. Sponsorship uses the published team telephone link. The site does not claim settlement verification or issue verified admission.

## Measurement scope and results

Measurements are local production previews on this Windows host, with identical before/after repository-prefix builds and the installed Chrome. They are **emulations**, not physical devices. Baseline is the imported CE-update main; measurements from other repositories/older audits were not reused as current results.

Broadband desktop and mobile slow-network profiles were measured cold and warm. Slow profile: Pixel 7 emulation, 200,000 bytes/s down (1.6 Mbps), 150 ms latency and 4x CPU slowdown. A WebGL draw hook excludes PMREM/setup drawing and records the first draw after the actual dragon-ready state. Initial Lighthouse does not press Enter and therefore cannot measure dragon readiness.

The unchanged full dragon still requires tens of seconds from entry to its first visible pose on the cold throttled profile; the final measurements are listed below. This is retained honestly; no quality reduction was used to hide transfer time. Slow-network decoration failure navigation recovers in roughly 4.35 seconds in the injected indefinitely stalled-model test, instead of waiting forever.

Detailed numeric results are recorded in the adjacent JSON evidence. Single-run timings are illustrative and subject to host/cache variation; they are not guarantees. GPU memory is not inferable from JavaScript heap snapshots alone, and repeated-route heap changes are not by themselves proof of either a leak or leak freedom.

### Before and final candidate

| Profile/cache | First dragon pose before | Final | Navigation before | Final |
| --- | ---: | ---: | ---: | ---: |
| desktop / cold | 2.34 s | 2.33 s | 3.07 s | 3.01 s |
| desktop / warm | 1.95 s | 1.94 s | 2.59 s | 2.58 s |
| mobile-slow / cold | 47.80 s | 46.62 s | 2.85 s | 2.81 s |
| mobile-slow / warm | 3.13 s | 2.31 s | 2.76 s | 2.74 s |

These are single runs. The cold slow-profile pose difference is small relative to the full download and is not evidence of a reduced GLB or a general dragon-speed guarantee. Original transfer size is unchanged. Warm-cache byte counts may be zero because the browser reuses its cache.

| Lighthouse | Performance before | Final | LCP before/final | TBT before/final | CLS before/final |
| --- | ---: | ---: | ---: | ---: | ---: |
| mobile | 92 | 89 | 757 / 756 ms | 327 / 396 ms | 0.000000 / 0.000000 |
| desktop | 99 | 99 | 948 / 1030 ms | 0 / 0 ms | 0.000149 / 0.000149 |

Accessibility, best practices and SEO were 100 before and after. Mobile TBT remains a limitation; this is not an across-the-board score improvement. An earlier candidate without the responsive preload scored 92 mobile / 98 desktop; these measurements are retained rather than replacing an unfavorable final sample with a better earlier score. All Lighthouse runs were initial navigation only, without entering the dragon scene.

The targeted logo test used cold Pixel 7 emulation at the slow network/CPU settings above. Baseline requested the selected 562,160-byte image at 3.918 s and it completed at 13.583 s. The final early request began at 0.214 s and completed at 6.599 s. There was one logo request in each case, at the same quality and dimensions. Logo-ready observation was 13.593 s before versus 6.726 s final. Intro button readiness in that test was 4.496 s before versus 6.347 s final: early logo transfer competes for scarce initial bandwidth. This explicit trade-off prioritizes having the approved homepage logo ready on entry; it does not claim faster initial intro readiness. A high-priority preload experiment offered no extra logo benefit, so the lower-priority early request is retained. Broadband desktop first-pose time remained about 2.34 s in both cold runs.

[Numeric evidence](production-reliability-metrics.json) records transfer, request timing, cold/warm cache behavior and long tasks. No physical device was used.

### Repeated-transition retention and visual preservation

A longer stress run exposed linear retention even though only two canvases remained connected. Heap snapshots traced cached GLTF parser associations through source material `dispose` listeners to old WebGLRenderer closures and detached canvases. Renderer disposal alone did not remove those shared material listeners in the installed Three.js version.

Each renderer now owns identical material copies, deduplicated within its actor. Releasing a route disposes those materials, its skeleton/environment resources and actor references. Geometry and decoded textures remain shared. Serialized material properties, texture references and independent disposal are covered by new tests. A controlled original-versus-owned-material render at the same pose was **pixel-identical** on Chromium; this is one controlled rendering comparison, not a claim of identical pixels on every GPU.

| Completed transitions | Heap before ownership fix | Heap after |
| --- | ---: | ---: |
| 6 | 10,124,172 bytes | 9,216,264 bytes |
| 12 | 11,340,008 bytes | 9,476,028 bytes |
| 18 | 12,599,388 bytes | 9,759,072 bytes |
| 24 | Not captured in the snapshot comparison | 9,796,896 bytes |

The final six-transition batch added approximately 38 KB rather than the earlier roughly 1.2 MB per batch. This is evidence of reduced retention and a near plateau in this run; it does not certify all possible memory behavior. [Memory evidence](production-reliability-memory.json) labels the measurement limits. Raw heap snapshots remain local because they are large diagnostic artifacts.

## Validation and remaining limits

- Clean `npm ci`, TypeScript, ESLint, security scans, zero-vulnerability dependency audit, root and repository-prefix production builds, **83 automated tests**, and the three additional dragon/path regression scripts passed before publication. No existing test was deleted, weakened or skipped to obtain passing results.
- Chromium, Firefox and WebKit layout sweeps cover 16 routes/modes at widths 320, 360, 390, 430, 768, 1024, 1440 and 1920: **384 visits**, with no document horizontal overflow. These layout sweeps deliberately blocked GLBs; separate runtime tests exercise real model loading/rendering.
- Final root and repository-prefix smoke checks added 64 route/viewport visits after the disposal change, with no page errors or failed asset responses.
- Failure-recovery coverage includes stalled GLB, failed transition JS, failed route JS/direct lazy failure, missing Canvas2D/WebGL, failed image decoding, stopped transition frames, Back during transition and rapid clicks. No uncaught page errors in the passing scenarios.
- The pre-existing large Three.js bundle warning remains. Full-model slow-network delay, real-device thermals/battery, GPU-memory profiling and prolonged physical-device stress remain limitations.
- Static-host HTTP status handling depends on serving the generated 404 correctly; a generic preview server's own 404 is not the application fallback. Apache cannot set real missing-route status using React metadata alone.

### Production-readiness checklist

- [x] Complete local validation and document reproducible checks.
- [ ] Complete CI, PR merge and repository Pages post-deployment smoke checks; record actual identifiers in the completion message.
- [ ] Have the official Apache operator confirm/publish the root build and recheck official-domain status/headers/SEO.
- [ ] Recheck certificate renewal before 13 January 2027.
- [ ] Independently confirm current organiser eligibility, schedule changes and CampX service availability before event day.

### Physical-device checklist

- Test a real budget Android phone and iPhone on Wi-Fi and cellular.
- Check first logo/intro/dragon, sustained scrolling, fire, school circles and repeated navigation.
- Rotate during phone transitions; use Back/Forward and background/resume; check reduced motion and keyboard/modal focus.
- Observe heat, battery, browser crashes and GPU-memory pressure over an extended session. No physical-device result is claimed here.

## Changed files

- `.github/workflows/pages.yml`
- `.github/workflows/validate.yml`
- `AGENTS.md`
- `AUDIT_REPORT.md`
- `CURRENT_CHECK.md`
- `DEPLOYMENT_RECOMMENDATIONS.md`
- `README.md`
- `docs/audit/campx-qr-verification.json`
- `docs/audit/production-reliability-2026-12-09.md`
- `docs/audit/production-reliability-browser.json`
- `docs/audit/production-reliability-memory.json`
- `docs/audit/production-reliability-metrics.json`
- `index.html`
- `public/.htaccess`
- `public/robots.txt`
- `public/sitemap.xml`
- `scripts/campx-registration.test.mjs`
- `scripts/check.mjs`
- `scripts/failure-recovery-audit.mjs`
- `scripts/material-ownership.test.mjs`
- `scripts/production-browser-audit.mjs`
- `scripts/reliability.test.mjs`
- `scripts/route-shells.mjs`
- `scripts/route-shells.test.mjs`
- `src/App.tsx`
- `src/Supragna2K27Home.tsx`
- `src/UseCanonicalUrl.tsx`
- `src/components/ErrorBoundary.tsx`
- `src/components/SakuraCanvas.tsx`
- `src/dragon/DragonTrail.tsx`
- `src/dragon/LazyDragonTrail.tsx`
- `src/dragon/breath.ts`
- `src/dragon/dragon3d.ts`
- `src/dragon/materialOwnership.ts`
- `src/home/Home.tsx`
- `src/intro/stage.ts`
- `src/main.tsx`
- `src/pages/events/Supragna2K27Events.tsx`
- `src/site/PageMetadata.tsx`
- `src/site/navigationReliability.ts`
- `src/site/siteConfig.ts`
- `src/transition/FireDragonTransition.tsx`
- `src/transition/MobileTransition.tsx`
- `src/transition/fire.ts`
- `src/transition/mobilePlayback.ts`
- `src/utils/canvas.ts`
- `vite.config.ts`


## Cleanup decision

The unreachable legacy gallery/home/event components and their original artwork were identified but retained: parked routes, historical imports, model tests, bake tools and future maintenance still reference parts of that tree. Archived `crimson-flight.glb`, `dragon.glb`, `ryu-original.glb` and `ryu-rigged.glb` are still source assets used by scripts/tests. Existing build-output exclusion remains; no original asset was permanently deleted.
