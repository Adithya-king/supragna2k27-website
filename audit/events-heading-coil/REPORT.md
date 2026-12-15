> Superseded: this implementation was rejected and removed. See ../events-dragon-restoration/REPORT.md for the restoration and its limitations.

# Events heading dragon wrap

The Events route uses a responsive open serpentine wrap fitted to the existing HTML heading. The existing long dragon armature enforces broad anatomical turning radii: a closed oval at the title's height forced the neck out of frame. The final pose is deliberately an open wrap, not a full closed coil. No anatomical limits or dragon assets were changed.

## Implementation

- `EventsHub.tsx` enables `events` only at `/events`; `/schools` keeps its previous default variant.
- `eventsHeadingCoil.ts` samples a broad responsive S and blends every spine station into the unchanged flight path. The release is reversible, bounded and eased; the original path and canvas stacking resume after release.
- `eventsHeadingMask.ts` makes a glyph-shaped depth texture from the HTML heading's measured characters. A depth-only plane in the same Three.js scene hides rear segments under the letters. The visible text remains real selectable HTML. There is no second dragon renderer or extra scene render pass.
- `DragonTrail.tsx` measures on layout/heading resize, preserves idle rig animation, bypasses time easing for reduced motion and uses existing observers/listener cleanup.
- `dragon3d.ts` owns and disposes the optional plane, geometry, texture and mask material. Model materials, lighting, rendering resolution, rig and visual effects remain unchanged. The mask exists only when requested by Events.
- `LazyDragonTrail.tsx` accepts the new variant; existing preloading and fallback paths are retained.
- `events.css` raises the dragon above the HTML only during the initial Events composition; pointer events remain disabled.
- `scripts/events-heading-coil.test.mjs` covers responsive finite noncrossing samples, body length, bounded reversible release and the exact handoff to the existing path.

## Validation

87 automated tests pass. ESLint, TypeScript (via production build), production asset/security checks and npm dependency audit pass; audit reports zero vulnerabilities. The existing large Three.js bundle warning remains.

Before/after browser screenshots were captured at widths 320, 390, 430, 768, 1024, 1440 and 1920. All seven were visually inspected, with additional inspection at the final narrower framing. No horizontal overflow was found. Desktop/mobile examples are included here; all captures and a short recorded down/up scroll are in `tmp/events-coil/` in the working checkout.

Browser checks cover forward/reverse/repeated/rapid scrolling, portrait/landscape resize, reduced motion, navigation away/back, history Back/Forward, direct load/refresh, delayed model download, WebGL initialization failure and Canvas2D failure. Content and registration/navigation remain accessible. Existing desktop cinematic navigation can wait for its model/timeout when the model or WebGL is unavailable; this change does not redesign that lifecycle or claim instant navigation in those conditions.

Home, About and Schools were checked not to enable the Events class/pose/mask. Their path-building and rendering configuration are unchanged. This is scope verification, not a claim of exhaustive pixel equality across every animation frame.

## Performance comparison

Single local Chrome samples, 3.5 seconds each, viewport 390x900 and 1440x900. `/schools` is the existing default-flight control of the same EventsHub layout; `/events` uses the new pose. Browser frame-callback timings are not GPU-rendered FPS or a physical-phone benchmark. See `performance.json`.

| Width | Existing control p95 callback interval | New Events p95 callback interval | Long tasks (both) | GLB requests (both) |
| --- | ---: | ---: | ---: | ---: |
| 390 | 7.1 ms | 7.1 ms | 0 | 1 |
| 1440 | 14.0 ms | 7.1 ms | 0 | 1 |

These short samples show no observed regression; timing variance prevents claiming a speed improvement. Heap samples are recorded but do not establish a long-duration leak guarantee. The optional depth plane adds one draw call during the heading pose; no model download or renderer is duplicated.

## Dragon checksum

Before and after SHA-256 of `public/models/red-chinese-dragon.glb`:

`F4F7BD3AA4F2718EF37C211962EBFF4E07EE59A718631B81A3A54D4A1B612839`

The GLB and all model textures/geometry remain byte-for-byte unchanged. Event facts, CampX, fees, SEO, Home intro, fire transitions and hosting/DNS are outside this change. No Apache deployment is performed.
