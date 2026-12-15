# Three.js performance audit

Local review build · Next.js 14.2.35 · React 18.3.1 · Three.js 0.187.0

[Open the homepage](http://127.0.0.1:3237/). No commit, push or deployment. This pass retains the existing world, camera path, native scrolling, 14 chapters, palette and document content.

## 1. What was expensive

- Thirty alpha-blended planes accounted for 30 of 36 WebGL hero submissions. The same three maps were paired with different opacities. They also overlap, so reducing submissions does not eliminate fragment overdraw.
- The world already cached the chapter boundaries. The navigation still queried six section rectangles per scroll event. A 79-tick sweep recorded 468 section rectangle reads after the test harness measured the stops. The same interval recorded zero after caching. Some layout remains when the document changes.
- Setup synchronously generated terrain, cloud noise, textures and merged landmarks before the first draw. The 1440 run recorded a 1,507 ms startup task. Profiling did not isolate driver time from JS or browser work. Island builders grew three JS number arrays and copied them to typed buffers. Bare and sapling materials were immediately overwritten. Untextured meshes carried UVs.
- Each fallback chapter built and depth-sorted new face objects with individual point arrays. About reached 31,184 fills. The highest sampled pre-GC heap was 42.08 MB during the 2D sweeps. This path remains sensitive to CPU rasterisation.
- The bird batch already used one draw, but its update built arrays and nested callbacks repeatedly. The resize handler reset drawing buffers in two steps. The low-power context request, renderer reuse, idle scheduler, visibility gating, cached shadows, static merged landmarks and lazy loading were already appropriate.
- No confirmed leak was found. Residual growth, GPU memory limits and measurement noise are discussed below. No hardware GPU timer or VRAM capture was available. Submission and triangle counts are measured workload indicators.

## 2. Before and after

Arrows show the original running build followed by the new local production build. Headless Chrome reported ANGLE D3D11 on an NVIDIA GeForce RTX 4050 Laptop GPU. Mobile results use Chrome viewport and DPR emulation on this GPU. They cannot establish performance on a mid-range phone.

Instrumentation used Chrome DevTools Protocol Performance metrics, GC, Long Tasks, Navigation Timing, requestAnimationFrame timestamps and GL calls including shadow submissions. Each pass stepped through all 13 intervals in 79 ticks. Directions alternated. Each viewport used a fresh browser context. Warm numbers are medians of per-pass metrics after the first pass. Timing includes test overhead. Runs were sequential, without network shaping or fixed CPU throttling. Single load timings are noisy and affected by host and shader caches.

### 2.1 Frame pacing

FPS is callback cadence, not a count of presented frames. The still renderer updates only when the rounded chapter changes. Its FPS includes unchanged ticks. Times are milliseconds. Worst is the largest sampled frame interval across all passes.

| CSS viewport | First FPS | First p95 | Warm FPS | Warm median | Warm p95 | Worst |
|---|---:|---:|---:|---:|---:|---:|
| 1440 × 900 | 58.3 → 76.8 | 107.2 → 69.2 | 130.0 → 144.0 | 7.0 → 6.9 | 13.8 → 7.1 | 277.6 → 159.8 |
| 1366 × 768 | 131.5 → 127.8 | 10.8 → 13.9 | 142.2 → 144.0 | 7 → 6.9 | 7.8 → 7.4 | 41.6 → 48.2 |
| 1024 × 768 | 108.3 → 137.0 | 21 → 7.7 | 139.0 → 137.4 | 7.0 → 7.0 | 10.6 → 10.5 | 49.1 → 41.6 |
| 768 × 1024 | 138.7 → 137.1 | 9.7 → 9 | 136.4 → 144.0 | 7.0 → 6.9 | 10.8 → 7.2 | 20.6 → 20.8 |
| 390 × 844 | 132.3 → 136.9 | 13.9 → 9.2 | 144.0 → 144.0 | 6.9 → 6.9 | 7.3 → 7.5 | 21.3 → 21.1 |
| 375 × 812 | 137.1 → 135.2 | 13.8 → 13 | 141.4 → 144.1 | 6.9 → 6.9 | 7.8 → 7.3 | 14.6 → 20.7 |
| 320 × 680 | 138.7 → 135.4 | 7.5 → 8.8 | 142.3 → 144.0 | 7.0 → 7.0 | 7.4 → 8.4 | 20.9 → 35.3 |
| 390 × 844 2D | 43.4 → 52.4 | 104.9 → 76.4 | 45.0 → 81.4 | 7.0 → 7.0 | 100.3 → 41.8 | 173.6 → 180.5 |

All seven warmed WebGL p95 values were below 16.7 ms. Some phone widths regressed slightly and the initial 1440 p95 remained 69.2 ms. The 2D worst interval increased despite lower typical cost. Neither a locked frame rate nor stutter-free startup is established.

### 2.2 Loading, CPU and submitted work

Load is loadEventEnd. Draw is time from navigation to first intercepted GL draw or 2D fill, including setup, not presentation. Task is the longest observed startup long task. Script is the mean change in CDP ScriptDuration per sweep. Times are milliseconds. The last two columns are independent per-tick maxima. For 2D the calls column counts path fills.

| CSS viewport | Buffer px | Load | Draw | Task | Script | Calls | Triangles |
|---|---|---:|---:|---:|---:|---:|---:|
| 1440 × 900 | 1440 × 900 | 589 → 237 | 3211 → 1789 | 1507 → 404 | 208.0 → 130.2 | 42 → 13 | 211733 → 211733 |
| 1366 × 768 | 1366 × 768 | 543 → 200 | 1526 → 649 | 824 → 116 | 121.5 → 80.4 | 42 → 13 | 211733 → 211733 |
| 1024 × 768 | 1024 × 768 | 499 → 233 | 1696 → 808 | 1027 → 149 | 158.6 → 97.5 | 42 → 13 | 211733 → 211733 |
| 768 × 1024 | 960 × 1280 | 242 → 254 | 684 → 642 | 373 → 111 | 163.2 → 78.2 | 41 → 12 | 156070 → 156070 |
| 390 × 844 | 487 × 1055 | 226 → 224 | 632 → 587 | 370 → 109 | 119.8 → 78.4 | 41 → 12 | 146431 → 146431 |
| 375 × 812 | 468 × 1015 | 229 → 192 | 775 → 549 | 459 → 92 | 131.6 → 83.4 | 41 → 12 | 156070 → 156070 |
| 320 × 680 | 400 × 850 | 355 → 209 | 836 → 576 | 431 → 96 | 121.6 → 115.5 | 42 → 13 | 156070 → 156070 |
| 390 × 844 2D | 390 × 844 | 304 → 230 | 737 → 574 | 322 → 70 | 863.6 → 462.6 | 31184 → 31184 | 0 → 0 |

Hero submissions fell from 36 to 7. Initial desktop triangles remained 118,666 including shadow work. Compact remained 81,200. Instancing reduced submissions, without dropping birds, vegetation or landmarks. Tighter neighbour bounds reduced some offscreen work but left peak triangles unchanged. Every before and after run recorded zero additional GL submissions or fallback fills over a 1.1 s idle window after settling.

### 2.3 Memory

Decimal MB. Raw is the highest JS heap sample at a pass end before forced GC. Start and end are post-GC. These samples do not measure cumulative allocations, native image memory, or actual GPU residency.

| CSS viewport | Passes | Raw | Start | End | Change |
|---|---:|---:|---:|---:|---:|
| 1440 × 900 | 3 | 7.78 → 7.4 | 5.9 → 5.73 | 6.73 → 6.7 | 0.83 → 0.97 |
| 1366 × 768 | 10 | 8.3 → 7.93 | 5.89 → 5.66 | 6.91 → 6.89 | 1.02 → 1.23 |
| 1024 × 768 | 3 | 8.27 → 7.41 | 5.89 → 5.73 | 6.72 → 6.72 | 0.83 → 0.98 |
| 768 × 1024 | 3 | 8.35 → 7.33 | 5.81 → 5.47 | 6.71 → 6.71 | 0.9 → 1.23 |
| 390 × 844 | 10 | 8.62 → 7.86 | 5.8 → 5.48 | 6.91 → 6.88 | 1.12 → 1.4 |
| 375 × 812 | 3 | 7.65 → 7.36 | 5.89 → 5.46 | 6.72 → 6.7 | 0.83 → 1.24 |
| 320 × 680 | 3 | 7.34 → 7.29 | 5.87 → 5.46 | 6.71 → 6.7 | 0.84 → 1.25 |
| 390 × 844 2D | 3 | 42.08 → 12.33 | 4.81 → 4.87 | 5.46 → 5.52 | 0.64 → 0.66 |

The smaller starting heap means retained deltas increased in several tests even when final heap stayed similar. Across the two ten-pass tests the final two post-GC samples differed by 6 kB and 5 kB. DOM node counts stayed constant within each timed run. In a separate eight-project navigation test, the first and last sampled home heaps were 7.215 and 6.739 MB on desktop, 7.202 and 6.742 MB at 320 px. Each detail page had zero canvases. Each return had one. Browser document teardown and history caching can affect these numbers.

A separate 60-second 1366 × 768 run made six continuous top-to-contact-and-back trips. Post-GC heap readings at 10-second intervals were 7.476, 7.567, 7.596, 7.593, 7.626 and 7.646 MB. All samples reported 882 nodes and 367 listeners. Growth of 0.17 MB between the first and last samples is small but nonzero. These checks cannot establish absence of leaks.

## 3. Files changed

Only the following existing source files differ from the pre-audit source snapshot. Sizes are bytes. This report is new.

| File in src/components | Before | After | Change |
|---|---:|---:|---|
| Navbar.js | 9315 | 9711 | Cache section tops and end threshold, invalidate via resize observers |
| sky/SkyScene.jsx | 952 | 1025 | Abortable lazy setup and unmount |
| sky/world.js | 11644 | 13755 | Cooperative startup, visibility, bounds, resize, shared material ownership |
| sky/atmosphere.js | 5023 | 7822 | Atlas, depth sorting, instance culling and opacity |
| sky/island.js | 7486 | 8361 | Typed vertex storage and optional UVs |
| sky/landmarks.js | 5902 | 5962 | Remove unused UVs, avoid colour-buffer copies, release temporary pieces |
| sky/flock.js | 2714 | 2908 | Reuse shape constants and vertex writers |
| sky/still.js | 2719 | 3704 | Reusable projection, depth and index workspace |

## 4. Implementation and asset inventory

- One lazily imported homepage world owns one visible canvas. Geometry is built once during setup with cooperative yields between CPU-heavy stages. No new render loop was added. Scroll uses cached positions, the existing smooth interpolation, camera orbit, fog and wind. The navigation updates React only on threshold changes. The camera renders on changes and cancels pending frames while hidden or out of view. The fixed host spans the viewport.
- Retained desktop 1.6 DPR and 2.3 MP caps, compact 1.25 DPR and 1.25 MP, fallback at most 1 DPR. Narrowing a desktop window now also applies the compact pixel cap, without rebuilding the terrain. Tested nominal DPR 1 desktop, 2 tablet and 3 phones. One drawing-buffer size update handles dimensions and pixel ratio. Shadow quality remains the initial profile on rotation.
- Thirty cloud planes share one THREE.InstancedMesh. Each visible instance receives a transform, atlas tile and opacity. The centre-depth sort preserves transparency order. Frustum checks are per instance and neighbouring geometry uses padded world boxes. The hero keeps its merged rock batch. Instancing unrelated landmarks or merging all chapters would work against culling. Smaller existing groves already provide lighter detail.
- Retained one directional PCF shadow map and hemisphere light. The nearest chapter casts shadows. A change of nearest chapter or resize invalidates the map. The existing eased intensity masks handoff. Map resolution is 1024² or 512². Estimated RGBA8 plus 32-bit depth storage is 8 or 2 MiB excluding driver overhead. No post-processing.
- Cleanup aborts pending setup, disconnects observers, cancels the frame, removes listeners, disposes instance buffers, releases unique geometries, materials, textures, shadow resources and renderer, and relinquishes the active context. Force-losing the context switched the page to the existing Canvas 2D renderer. The 2D workspace reuses typed buffers and temporary math objects, retaining the largest visited chapter’s capacity. No full-page bitmap cache.
- Counted 19 distinct active mesh geometries in the WebGL world after assembly. There are 20 original scene materials versus 6 after batching, excluding internal shadow programs and unsent construction temporaries. Four sampled texture uploads became two. No further texSubImage2D calls appeared during sweeps. Summed bufferData payloads fell from 15,431,012 to 14,928,140 bytes desktop and 12,958,256 to 12,455,384 compact. These are upload counts, not resident bytes.

### Geometry

Generated triangle counts were checked directly from position attributes. The full terrain has 56,778 triangles, compact 38,045, small grove 9,639, shared bare base 29,074, distant island 2,267 and fallback bare base 6,214. The fallback hero uses the small tree mesh. About reuses one main and two small pieces. The flock and particles share 48 triangles. Thirteen merged rocks contribute 468. The cloud batch uses up to 60 triangles.

| Landmark | WebGL | Canvas 2D |
|---|---:|---:|
| Education | 336 | 336 |
| EcoGene Watch | 5000 | 2732 |
| SkillGraph | 2208 | 822 |
| Sustainable Bharat | 840 | 348 |
| Mithya AI | 2208 | 822 |
| ROUTELESS | 720 | 324 |
| Dynamic Train ETA | 2016 | 828 |
| VoltCharge | 1092 | 846 |
| CampusLoop | 432 | 432 |
| Skills | 240 | 240 |
| Research | 2400 | 2106 |
| Contact | 1284 | 660 |

## 5. Dependencies and loading

No packages installed, removed or upgraded. No change to package files, JavaScript/JSX, Next, React or vanilla Three.js. The production build lists 107 kB first-load JS on home, previously 106 kB. Encoded JS observed including the lazy scene rose from 272,986 to 275,312 bytes. Delaying four lazy JS chunks still allowed navigation to Projects with the full 14-stop HTML present. Releasing the chunks produced one canvas at the expected scroll position, with no repeated chunk URLs. The four local JS files measured 356,923, 234,160, 4,367 and 25,114 bytes uncompressed.

## 6. Asset decisions

No GLB, GLTF, KTX2 or imported texture assets are used by the 3D environment. No manual compression commands are required. Draco, Meshopt and KTX2 would add tooling without an applicable asset here.

The generated mineral map stays 256 × 256. Three 384 × 384 desktop cloud maps became one 1152 × 288 atlas. Three compact 256 × 256 maps became 768 × 192. The density function reaches zero by 73% of the image height, so the atlas retains the top 75% and original texel density. The 2D path keeps three 256² source canvases and skips the mineral map. Estimated GPU RGBA8 storage for mineral plus clouds including mipmaps drops from 2.58 to 2.02 MiB desktop and 1.33 to 1.08 MiB compact. Standard linear magnification, trilinear minification and anisotropy 1 remain appropriate for these small maps. Estimates exclude source canvases and framebuffers.

All 21 public assets were inspected and byte-checked. None are 3D inputs. The portrait is 1024² at 246,134 bytes. The two project previews are 1185 × 741 at 83,400 and 70,196 bytes. Logo variants and favicon are 280–284 × 284 at 19,794–64,516 bytes. Six certificate previews are 1000 × 683–706 at 33,268–62,768 bytes. Six certificate PDFs span 159,469–299,080 bytes and the résumé is 77,697 bytes. All remain untouched.

## 7. Functional and responsive checks

- Next production build generated 21/21 pages. Existing ESLint runner checked 38 modules without findings. Syntax and alias checks, 15 sitemap entries and 10 isolated contact checks passed.
- HTTP checks covered home, eight project pages, six redirects, expected 404, robots, sitemap, PDF, canonical and anchor checks, 41 local URLs and all public files. All seven linked repositories and both demo URLs returned 200 with matching titles. External workflows were not exercised.
- At every listed size, checked all 14 stops in WebGL, reduced motion and forced context-loss fallback. Checked one persistent canvas within each mode, bounds, rotation and return, bird submissions, intermediate scrolling, reduced-motion wheel input and section navigation. Touch events were emulated at the four smaller sizes. Extra normal-motion runs covered anchors, mobile dismissal, history, skip link, simulated hidden/resume and a cold 2D Research deep link. No unexpected console or page errors were recorded.
- Desktop and small-screen interactions covered all eight detail pages, Back, Forward, breadcrumb, all six preview dialogs with keyboard and focus checks, downloads, empty and invalid contact submissions, and the generated draft URL. The existing Request a Resume button still prefills the form. The résumé PDF returned a PDF signature. The contact API is locally unconfigured. POST checks returned 400, 400, 503 and 429 as expected. Provider success and failure were simulated. No email was sent.
- Compared matching hero, About, EcoGene and Skills screenshots at 1366 and 390 px, plus the mobile fallback. Hero WebGL differences were at most two channel levels. Transient header opacity varied on some captures. No intentional changes to the artwork, colour palette, chapter order or content.

## 8. Limits and next measurements

The browser occasionally dropped page-level reduced-motion emulation on navigation, producing a 149 or 169 px history offset. With the browser-wide preference held constant, the first and last project restored exactly at 1366 and 320 px. Physical phones, Safari, Firefox, sustained battery use, live mail and driver-level GPU timings remain unverified. The large first-run desktop spike and the 2D transition tail are the main remaining risks. Validate these on representative phones before choosing any further fidelity tradeoff. The site is running locally for review.
