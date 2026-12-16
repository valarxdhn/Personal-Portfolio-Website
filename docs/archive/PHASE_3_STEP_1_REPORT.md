# Phase 3 · Step 1 — Floating sky hero

**15 December 2026 · Local prototype for review**

[Open the local prototype](http://127.0.0.1:3222/). Start at the top and scroll a short distance to see the camera approach the island. The next section is the existing About section. Explore Projects and Download Resume are ordinary HTML links. The remainder of the site is the Phase 2 portfolio.

## Scope and recovery

Read PORTFOLIO_AUDIT_REPORT.md and PHASE_2_CLEANUP_REPORT.md before editing. Worked only in the release checkout on main at `c80d40f7e956eea4e9c986d07afdb33fc737273f`. No change to Git history, remote repository, production hosting, secrets or any other checkout.

The existing ../phase2-recovery.zip passed its ZIP integrity check. That snapshot predates cleanup. The separate ../phase3-start.zip captures the actual Phase 2 working tree, including both reports, the untracked project images and the accumulated source edits. I verified all 62 files byte for byte before editing. Compare separately extracted files against the working tree to recover Step 1 changes. A reset to HEAD would discard older work.

I checked the seven audited references again. All seven original files were accessible from the profile Library, outside Git. They comprise the numbered cliff, study island, lone tree, Dhanush composition and wide island views, plus Floating Basalt and Windswept Olive Tree. The left-hand introduction and off-centre tree follow the composition in 04, with vegetation and rock proportions guided by 01 and 05. The [Skyfield reference](https://threeui.com/skyfield) informed depth and camera framing. No reference was replaced or used as a flat background. No new image or model files were added.

## Runtime and dependencies

- Next.js **14.2.35**, React and React DOM **18.3.1**, lucide-react **0.460.0** remain unchanged. React Three Fiber 9 was excluded. Direct Three.js avoids adding Fiber or Drei for one imperative camera, one static mesh batch and an on-demand render loop.
- **three 0.187.0** is the sole added package. The npm registry request failed with EACCES and there was no suitable npm cache entry. I copied the existing installed package from a separate local dependency tree, checked its manifest version, and recorded the matching registry URL and SHA-512 integrity field from that lockfile. The lock contains no local path. npm ls resolved three@0.187.0. Only the root dependency list and node_modules/three changed in the parsed lock. A clean online npm ci and independent registry integrity verification remain untested.
- All code is JavaScript/JSX. The existing App Router and shared server layout remain in place.

## Files and architecture

| File | Change |
|---|---|
| package.json and package-lock.json | Add the pinned Three.js package. |
| src/app/page.js | Replace the homepage trefoil mount and hero copy with the requested name, role, introduction, actions and sky mount. Preserve links to both profiles. The source from About onward matches Phase 2. |
| src/components/Navbar.js | Apply a transparent header treatment only at the top of the homepage. Reuse the existing sticky navigation everywhere else. |
| src/app/globals.css | Scope sky styling to the hero and its header. Add responsive text framing, the short sticky interval, visible focus and reduced-motion rules. Remove obsolete hero-specific rules. |
| src/components/sky/SkyScene.jsx | Client boundary. Import the renderer only after the hero enters the viewport. Ignore late imports after unmount. |
| src/components/sky/world.js | Single canvas and perspective camera, fog, sun, hemisphere fill, shadows, background formations and fragments. Handle sizing, motion, visibility and disposal. |
| src/components/sky/island.js | Deterministic procedural geometry for strata, fractured boulders, roots, windswept branches, leaves, grass, moss and hanging plants. Combine terrain and vegetation into one geometry. Share the distant geometry. |
| src/components/sky/atmosphere.js | Procedural mineral grain and three reusable cloud textures. Compute soft density from overlapping spheres, perturb edges with turbulence and shade for sunlight. Arrange cloud banks across multiple depths. |
| src/components/sky/still.js | CPU projection of the same low-detail geometry and clouds for a static Canvas 2D fallback. |

No Step 1 source files were deleted. The old HeroCard.js remains unmounted in case the previous approach is needed during review. Public files, contact components, API, routes, metadata configuration and sitemap were left in place.

## Visual and interaction decisions

The blue sky warms toward the horizon. Dark typography sits in clear space to the left on wide displays and above the island in portrait layouts. The island receives directional light and a cached shadow map. Clouds use depth-separated textured planes with baked volume shading. This is an approximation of volumetric clouds. It cannot reproduce the interior of a cloud during a fly-through. The terrain and tree are original procedural geometry with visible facets, without scanned materials or photorealistic models.

Native scrolling drives one normalized hero progress value. A 22 svh sticky interval gives a short camera preview before the existing page continues. No wheel interception, scrolling library or section-specific canvases. The renderer is confined to the hero for this step. A later approved expansion could move the same mount to a homepage wrapper and supply chapter poses.

## Performance, accessibility and diagnostics

- Geometry and texture quality are selected at scene creation. Compact mode applies below 800 CSS pixels, on low-core devices and for software drawing. Camera framing follows the CSS breakpoint on resize. Rendering is capped at 1.25× or 1.6× device density and roughly 2.3 million pixels. Shadows use 512 or 1024 pixels per side.
- Development measurements recorded 46 render calls with approximately 70,316 triangles at 1366 × 768 and 51,276 at 390 × 844. These counters describe a sampled view, not a device-independent frame rate. A 168 px native wheel movement advanced the camera and produced a bounded set of easing frames. The counter stayed at 44 as scrolling continued from about 1498 to 1813 px offscreen. Temporary instrumentation and the test-only fallback switch were removed. The final version also skips a redundant initial resize draw and adjusts the easing curve.
- With Chrome emulating reduced motion, the sticky interval disappeared and the scene stayed at pose zero with the same frame counter before and after 115 px of scrolling. I restored normal emulation. Forced software mode rendered the low-detail scene at 390 × 844 with no WebGL context. Real hardware context loss was not induced.
- The canvas is decorative, non-focusable and pointer-transparent. The HTML text, navigation and links remain available if the graphics bundle fails. The software still redraws on resize. It does not follow the camera. Reduced motion disables the scroll transition.
- Cleanup disconnects both observers, cancels queued frames, removes event listeners, disposes unique geometry, materials, textures, light shadows and the renderer, and removes the canvas. Context loss switches to the fallback. These are lifecycle checks. A long-session GPU allocation profile and physical-device battery measurements remain outstanding.

## Verification results

| Check | Result and evidence |
|---|---|
| Production build | Passed. Next.js compiled, generated 21 of 21 pages and started on port 3222. The homepage first-load JS estimate was 107 kB, excluding the deferred graphics code. Two Webpack cache snapshot warnings were non-blocking. |
| ESLint and source checks | Existing workspace Next Core Web Vitals runner reported no diagnostics across 36 modules. Syntax, alias imports and git diff --check passed. |
| Chrome WebGL | One Three.js WebGL canvas rendered in the production hero. No errors or warnings were reported in the sampled production console. Reopened the hero at the normal browser size for review. |
| Responsive | No horizontal overflow at 320 × 680, 390 × 844, 768 × 1024, 811 × 762, 960 × 800, 1024 × 768 and 1440 × 900. Checked portrait and desktop text against the scene. At 320 × 680, the actions ended at 378 px and the hero occupied 800 px, so the lower island and scroll hint require scrolling. |
| Camera and fallback | Observed native wheel movement, bounded updates, idle suspension, the emulated reduced-motion path and the forced 2D render in development. Fixed an early gap before About, a breakpoint mismatch and foreground clouds obscuring the island. |
| Navigation | Mobile Projects landed at 64.95 px and desktop Explore Projects at 64.85 px beneath the 64.8 px sticky header. The résumé anchor has a download attribute and its PDF returned 200 with a valid signature. |
| HTTP and SEO | All eight project pages and / returned 200. Six legacy redirects returned 307 and the unknown project returned 404. Five flows, canonical tags, robots, sitemap and 15 sitemap entries passed checks. |
| Links and assets | 41 distinct local URLs and all rendered fragments resolved. All 21 public assets matched their original bytes. GitHub and demo URLs matched the source. No new live third-party account or demo testing was performed. |
| Contact | Ten isolated handler checks passed. Local GET reported unconfigured. Empty input and honeypot returned 400, valid input returned 503 and throttling returned 429. No live email sent. |

## Limitations and stop point

This is a hero prototype. The environment ends before About. The island has a stylized rocky silhouette, the sky uses a CSS atmosphere beneath the WebGL scene, and the cloud layers approximate volume. No physical mobile or sustained GPU stress test was run. A browser timeout interrupted the final client-side EcoGene detail transition check, so teardown on that particular navigation could not be confirmed independently. HTTP checks for that URL passed. The local preview requires its running server. The previous port 3207 preview was stopped to prevent sharing the same Next build output.

No GitHub push, Vercel deployment, additional section redesign or replacement reference generation. **Stopped for review.**
