# SUPRAGNA 2K27

Existing React festival website for Siddhartha Academy of Higher Education, 19–20 February 2027. The approved Japanese theme and original animated dragon are preserved.

Official public website: **https://supragna.in/**. This imported repository currently deploys separately to **https://adithya-king.github.io/supragna2k27-website/**. A GitHub Pages deployment does not establish that the Apache-hosted official domain was updated.

## Development

Use Node.js 22 or newer and npm:

```sh
npm ci
npm run dev
```

The dev server binds to 127.0.0.1. Stack: React 19, TypeScript, Vite, React Router, Three.js, GSAP, Canvas2D and SCSS. There is no local registration backend, authentication service or payment database.

## Build and deployment

```sh
npm run build
```

The default build uses `/` for a root-domain deployment. For repository Pages, set `GITHUB_PAGES=true` before building; its default asset base is `/supragna2k27-website/`. `SITE_BASE` overrides that asset prefix when explicitly configured. BrowserRouter uses the same Vite base. Do not set `SITE_BASE=/` for a repository-prefixed deployment.

`src/site/siteConfig.ts` is the single official origin, canonical URL policy and active route catalogue. Vite supplies that origin as `import.meta.env.VITE_SITE_URL` and fills HTML social metadata. Canonical page URLs end with `/` and omit query strings/fragments. Asset base and canonical origin are deliberately separate.

The build generates static route shells, a noindex `404.html`, sitemap and robots file. The source crawler files are templates; deploy **the complete `dist/` output**, never source `index.html`. On GitHub Pages choose the existing GitHub Actions workflow rather than a branch-root source. The workflow tests, builds and uploads `dist/`. Its custom 404 must not be replaced with the home shell.

Cloudflare configuration is provided by `wrangler.jsonc` and `public/_headers`; Apache rules are in `public/.htaccess`. These files do not configure GitHub Pages response headers. Neither config proves access to or an automatic deployment relationship with `supragna.in`. Do not change host/DNS settings without authorization.

## Validation

```sh
npm run lint
npx tsc -b
npm audit
node --experimental-strip-types --test scripts/*.test.mjs
node --experimental-strip-types scripts/test_dragon_lead_in.mjs
node --experimental-strip-types scripts/test_school_row_path.mjs
node --experimental-strip-types scripts/test_transition_flight.mjs
npm run build
```

On PowerShell, expand the test list if the installed Node version does not expand globs:

```powershell
$tests = Get-ChildItem scripts/*.test.mjs | ForEach-Object { $_.FullName }
node --experimental-strip-types --test @tests
```

Browser audit scripts use an independently installed Playwright package. Set `PLAYWRIGHT_MODULE` to its absolute `index.mjs` path if not installed in this project's resolution path, `TEST_URL` to a production preview URL including its base prefix, and optionally `CHROME_PATH`. Install Playwright Chromium, Firefox and WebKit. `TEST_ENGINES=chromium,firefox,webkit` runs the route/layout sweep; failure-recovery tests use Chromium. Browser tools are audit tooling, not production dependencies.

```sh
node scripts/production-browser-audit.mjs
node scripts/failure-recovery-audit.mjs
```

Serve `dist` with directory indexes and its custom 404 page, using HTTP 404 for missing paths. A plain server's generic directory 404 will not exercise the React not-found page. Browser sweeps label model-blocked layout testing separately from real WebGL tests. No emulation result is a physical-device test.

## Registration

Registration remains open through the supplied CampX links and QR images: ₹300 one-day and ₹500 two-day passes. The site displays event-of-interest context from validated query parameters before the participant continues to CampX. That context is not an event booking or payment proof, and is not automatically sent as undocumented CampX parameters. Sponsorship directs visitors to the published team contact. Never create registrations or payments during verification.

QR artwork is preserved. The audit decoded both images with ZXing-C++ (the rounded finder artwork was not recognized by jsQR). See the current audit report for the exact approved destinations and verification scope.

## Dragon and runtime

`DragonTrail` computes the existing scroll path; `dragon3d.ts` loads the original Meshopt/WebP GLB, shares model geometry and decoded textures, clones each rig, and owns identical material instances per renderer so disposed-renderer listeners cannot accumulate on shared materials. Route-owned GPU resources and materials are disposed on release. Phone transitions use the existing baked playback; desktop transitions retain the original live model and fire. No new quality tier, texture derivative or reduced resolution is introduced.

The page content and intro do not require a successful dragon load. Navigation waits are bounded, stale work is invalidated on history navigation, and rendering/route errors have recovery states. A failed decorative renderer may fall back without granting registration/payment status. Source art and original models are retained even where archived model copies are excluded from deployment output.

## Git workflow

Read `AGENTS.md`. Authorized implementations start from latest `main`, use a dedicated branch, run relevant checks, commit, push, create a PR, respect required checks/approvals, merge and verify deployment automatically. Read-only questions do not trigger commits. Never force-push or bypass protections. Explicit later user instructions take precedence.
