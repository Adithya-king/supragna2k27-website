# Events dragon restoration

The attempted heading wrap from PR #8 was rejected by the owner for an unnatural upside-down silhouette, horizontal body placement and masking artifacts. The earlier ellipse and open-S renders did not demonstrate a convincing natural coil within the existing rig's anatomical bend limits. Following the owner's explicit fallback, this release restores the previous stable Events animation instead of retaining an inferior wrap.

## Changes

- Restore the previous spine/path, orientation behavior, canvas stacking and original renderer from commit 72481be. Remove the new coil generator, depth-mask helper, mask geometry/material/texture, heading resize/font hooks and coil-only tests.
- Disable fire/smoke/glow only in the initial Events heading region (first 65% of viewport height). Clear residual particles on returning to the top. Keep normal idle rig/breathing movement and existing scroll motion. Fire behavior farther down and page-to-page fire transitions remain unchanged.
- Gate the quiet heading option specifically on `/events`; `/schools`, Home, About and all other page configurations remain unchanged.

This is a stable-animation restoration, not a claim that a new natural coil was achieved. The restored composition still uses the previous right-side dragon with part of its body extending offscreen. No text occlusion is applied; the HTML heading retains its original stacking, typography and selection behavior.

## Evidence

Actual desktop (1440x900) and mobile (390x900) screenshots were inspected before release. Before screenshots preserve the rejected implementation; after screenshots show the restored stable composition. Automated browser checks confirmed no coil/depth classes, an empty fire canvas across multiple initial samples and after scroll-back, portrait/landscape reflow without horizontal overflow, navigation away/back and no JavaScript errors.

85 existing tests passed. The two tests belonging to the removed coil implementation were removed with it. ESLint, TypeScript/production build, production security/asset checks and npm audit passed (zero vulnerabilities). The existing large Three.js bundle warning remains.

GLB SHA-256 before and after:
`F4F7BD3AA4F2718EF37C211962EBFF4E07EE59A718631B81A3A54D4A1B612839`

The dragon model, textures, geometry, rendering resolution, lighting and model materials are unchanged. Event information, registration fees, CampX, hosting, DNS and the official Apache-hosted supragna.in are untouched.
