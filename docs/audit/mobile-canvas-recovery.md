# Mobile Canvas2D phase recovery - 9 December 2026

The mount-only renderer effect called onClosed when Canvas2D was unavailable, then returned without installing a frame loop. Subsequent opening phases had no effect to deliver onOpened, so the App watchdog completed navigation roughly four seconds later.

MobileTransition now records unavailable Canvas2D in component state. A separate phase-dependent effect handles closing/opening, using the existing latest-callback ref and marking the phase done before invoking its callback. Idle/waiting do not emit callbacks, same-phase rerenders do not repeat them, and no timer or listener is installed on the unavailable-canvas path. The existing animation loop and App watchdog are preserved.

Chromium Pixel 7 emulation, Canvas2D returning null throughout, three repeated navigations: baseline 5142/4456/4085 ms; candidate 977/586/244 ms. Candidate also passed rapid clicks, portrait/landscape resize and browser Back/Forward. No uncaught page errors. A separate React StrictMode component probe exercised closing/closing/waiting/opening/opening/idle/closing/waiting/opening, observed exactly two close/two open callbacks, then unmounted and observed no later callback.

Reproduce browser lifecycle coverage with PLAYWRIGHT_MODULE pointing to Playwright index.mjs, optional CHROME_PATH, and TEST_URL pointing to the candidate Vite server; run node scripts/mobile-canvas-recovery-audit.mjs. Set BASELINE_URL only when comparing a separately served pre-fix build. Subsequent regression runs default to candidate-only assertions.

The active dragon GLB checksum before and after is f4f7bd3aa4f2718ef37c211962ebff4e07ee59a718631b81a3a54d4a1b612839. No dragon asset, render quality, CampX code, festival information or hosting configuration changed.
