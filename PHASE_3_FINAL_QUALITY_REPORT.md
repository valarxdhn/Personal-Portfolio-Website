# Phase 3 final quality review

Local production preview at [127.0.0.1:3237](http://127.0.0.1:3237/). This pass retains Step 2, its 14 stops, colour palette, routes, contact API and public files. No commit, push or deployment was made.

## 1. Functionality audit

- **Navigation.** Reproduced a stale page after a native section jump followed by a client-side project link. Back changed the address but left the project detail on screen. Project entries and skill examples now use normal document links so Chrome owns restoration. This trades a client-side transition for a document request when opening a project. The existing Next.js breadcrumb returns to the Projects anchor. Tested Back across all eight projects, Forward on EcoGene Watch, the breadcrumb and history between section anchors.
- **Mobile menu.** Escape returns focus. Outside pointer/focus and crossing to the desktop breakpoint dismiss the drawer. Tested opening, choosing links, Escape, outside tap, home, skip link, hero shortcuts and all six section targets. Scroll tracking updates React state only when the current section or header state changes.
- **Downloads.** In desktop and 320 px Chrome, clicked the résumé and all six certificate downloads and checked PDF signatures. Opened every preview with Enter, decoded the preview, used Tab and closed via Escape or Close. Checked return focus and dialog width.
- **Contact.** Added field-specific error associations, first-error focus, readable input sizing, draft guidance, clipboard failure feedback and timer cleanup. Tested four empty errors, malformed email, a valid draft request including the recipient, encoded subject and reply address, and a mocked clipboard write. The browser requested a mailto draft. No live email was sent. The clipboard test does not establish OS permission.
- **Destinations.** HTTP requests returned 200 with matching titles for the seven linked GitHub repositories, GitHub profile, [EcoGene Watch](https://ecogene-watch.vercel.app/) and [SkillGraph](https://skillgraph-gilt.vercel.app/). Checked the detail-page destinations against the data. No demo or repository was added without evidence. Verification portals and the publication page responded. LinkedIn served a CAPTCHA and its short link returned a LinkedIn shell, so the specific profile and announcement remain unconfirmed. No external app workflows or credential verification submissions were performed.

## 2. Personal information and evidence

- Standardised the hero and contact location to Mangalore, Karnataka. Kept Mangaluru in the conference venue. Checked Dhanush, Computer Science Engineering student, Sahyadri College of Engineering and Management, B.E. Computer Science and Engineering, 2025–2029 and first-year CGPA 8.85/10. Dates and CGPA are owner-supplied and absent from the résumé. The résumé corroborates the name, degree, institution, school results, public handles and dhanushmk95@gmail.com. Email ownership and delivery were not independently verified.
- The [IJIRT record](https://ijirt.org/article?manuscript=206803) matches the site title, seven authors, volume 13, paper 206803, pages 509–513 and year 2026. The certificate names Dhanush, Srinivas Institute of Technology, Mangaluru and May 11–12, 2026. It carries the same title as the journal paper. Removed unsupported defence wording and stopped treating the journal page as certificate verification. The conference card uses the event range.
- **Résumé conflict for owner review.** The PDF describes a separate paper and says conference details are pending. The certificate shows the same title as IJIRT. Matching titles alone cannot establish whether the underlying work differed. Preserved the original PDF. The site uses the documented event information without asserting two different papers.
- Checked the six certificate PDFs. CodeChef names, dates and IDs matched. Infosys shows a number beside the name and instructs QR verification. Removed the unconfirmed credential-ID label and retained the portal. The Aerophilia document confirms participation and Team Ideators, without a visible event date. May 2026 comes from existing data.
- Compared READMEs and manifests for [EcoGene Watch](https://github.com/valarxdhn/Eco-gen), [SkillGraph](https://github.com/valarxdhn/Skill-graph), [Sustainable Bharat](https://github.com/valarxdhn/prediction), [Mithya AI](https://github.com/valarxdhn/ChatBot), [ROUTELESS](https://github.com/valarxdhn/prompt-battle), [VoltCharge](https://github.com/valarxdhn/SKILL-LAB-PROJECT-) and [CampusLoop](https://github.com/valarxdhn/CampusLoop-). CampusLoop documents a simulated client-side MVP with localStorage, conflicting with the former Supabase/PostgreSQL claims. Updated both descriptions and stack labels from the records. Replaced generic labels for VoltCharge and ROUTELESS with documented technologies. The simulation description remains. Dynamic Train ETA has no linked repository or demo. Its stack, individual contributions and college Demo Day participation remain existing portfolio claims, not independently established by package files.

## 3. Motion and visual consistency

The camera follows native document scroll through measured chapter boundaries. Measurements refresh on layout changes. A smaller orbit and a gentle pullback between stops replace the stronger zoom. Shadow intensity eases down and up around the light handoff. The reading column holds still. Supported browsers lift headings by at most 8 px near the viewport edges. Reduced motion disables those effects and snaps to a chapter view. Improved hero contrast, heading wrapping, action consistency, field focus, touch input size and certificate image proportions. Fixed a one-pixel tablet overflow from the hero mist.

## 4. Environmental details

Three distant birds, one intermittent nearer bird and eight flecks share one dynamic 48-triangle batch. Swept wings move out of phase. Cloud banks drift, canopy vertices bend and fog density changes subtly during travel. Motion advances with scrolling and rests when reading. Reversing scroll reverses the motion. The fallback uses still chapters. Reduced motion holds the flock and wind still.

## 5. Performance and rendering

The hero rocks now share one batch. Small groves use a lighter mesh. Removed collapsed triangles, reduced dense vegetation, shared terrain and landmark materials, reused cloud materials and trimmed transparent cloud margins. Only the closest composition casts cached shadows. No post-processing was added. Compact rendering caps at 1.25 DPR and 1.25 million pixels. Desktop caps at 1.6 DPR and 2.3 million. The 2D path caps at 1 DPR, skips mineral generation, uses lighter geometry, corrects the lighting vector and clears the preceding scene before repainting.

A single requestAnimationFrame is scheduled on demand. Hidden pages cancel scheduled work. Simulated visibility changes stopped and resumed GL drawing. Context loss switched to a single fallback canvas. Cleanup disconnects observers, removes listeners, cancels frames and disposes unique materials, geometry, maps, shadows and the renderer. Resource disposal was inspected in code. GPU memory was not directly measured.

### Measurements

Headless Chrome reported ANGLE Direct3D 11 on an NVIDIA RTX 4050 Laptop GPU. Local production server, fresh contexts, Chrome DevTools Protocol Performance metrics, forced GC, instrumented GL submissions and Canvas 2D fills. Each pass sampled 53 animation-frame ticks across 13 intervals. Counts include shadow passes. FPS below measures browser callback cadence, not guaranteed displayed frames. Final WebGL passes submitted the flock batch on 51 of 53 ticks. The static fallback only repaints on chapter changes.

| Sample | Before | Refined |
| --- | ---: | ---: |
| Desktop hero GL calls / triangles | 47 / 134,946 | 36 / 118,666 |
| Desktop peak calls / triangles during sweeps | 50 / 596,250 | 42 / 211,733 |
| Phone viewport hero calls / triangles | 47 / 96,866 | 36 / 81,200 |
| Phone viewport peak calls / triangles | 47 / 358,765 | 41 / 156,070 |
| 2D peak face fills per sample | 141,928 | 31,184 |
| 2D third sweep FPS / p95 frame time | 6.3 / 819 ms | 25.5 / 118 ms |
| Encoded JS observed including lazy scene | 271,325 bytes | 273,292 bytes |
| Idle submissions over 1.5 s after settling | 0 | 0 |

| Final sample | Load event / canvas observed | First sweep FPS, median / p95 | Warm sweep FPS range, p95 range |
| --- | --- | --- | --- |
| 1366 × 768, DPR 1 | 1,449 / 3,876 ms | 45.4, 7.4 / 95.6 ms | 115.6–144.1, 7.1–14.0 ms |
| 390 × 844, DPR 3, GL buffer 487 × 1055 | 462 / 1,408 ms | 115.4, 7.0 / 19.6 ms | 141.3–144.5, 7.2–8.0 ms |
| 390 × 844, forced Canvas 2D | 481 / 1,311 ms | 25.1, 13.8 / 132.4 ms | 25.5–28.1, 112–118 ms |

Baseline load events were 895, 546 and 604 ms respectively. Desktop first sweep previously averaged 64.1 FPS with p95 28.7 ms. The final desktop cold run was slower despite lower geometry cost. These single-run local timings include machine and browser variability. Canvas observation includes automation wait time and is not a paint metric. There is still visible risk of startup stutter and fallback stalls.

After ten alternating WebGL traversals, JS heap after GC went from 6.60 to 7.63 MB desktop and 6.54 to 7.57 MB phone viewport. DOM nodes stayed at 903 and 906 respectively. Three 2D traversals went from 5.76 to 6.15 MB with 905 nodes. Small retained growth merits longer profiling. The samples do not rule out leaks.

## 6. Dependencies

No installs, removals, framework upgrades or lockfile changes in this pass. Kept Next.js 14.2.35, React 18, Three.js 0.187.0, lucide-react and JavaScript/JSX. Used existing external QA tooling. Next reported its optional sharp recommendation on local image requests. Image checks passed without adding it.

## 7. Responsive verification

| Viewport | WebGL / reduced motion / forced 2D | Navigation and resizing |
| --- | --- | --- |
| 1440 × 900 | 14 / 14 / 14 | Desktop, pass |
| 1366 × 768 | 14 / 14 / 14 | Desktop, pass |
| 1024 × 768 | 14 / 14 / 14 | Desktop, pass |
| 768 × 1024 | 14 / 14 / 14 | Drawer and touch, pass |
| 390 × 844 | 14 / 14 / 14 | Drawer and touch, pass |
| 375 × 812 | 14 / 14 / 14 | Drawer and touch, pass |
| 320 × 680 | 14 / 14 / 14 | Drawer and touch, pass |

Checked horizontal bounds, stable canvas identity within each mode, rotation and return, section offsets, reduced-motion wheel behaviour, bird batch submission and intermediate scrolling. Captured all WebGL stops and selected transitions and fallback views. Reviewed framing, text and silhouettes in screenshot samples. No horizontal overflow detected. Also cold-loaded Research with WebGL unavailable. The viewport sweep preceded restoration of the detail-page Next breadcrumb. The homepage remained unchanged and the final breadcrumb was retested at desktop and phone widths.

## 8. Build and tests

- Existing ESLint runner with Next core web vitals checked 38 modules without findings. Syntax and aliases, 15 sitemap entries and 10 isolated contact checks passed, including mocked provider success and failure.
- Production build generated 21/21 pages. First Load JS was 107 kB on home and 102 kB on project details. The homepage route itself was 5.47 kB.
- HTTP checks passed for home, eight detail pages, six redirects, résumé, sitemap, robots and expected unknown-project 404. Contact GET reported unconfigured. Test POST responses were 400, 400, 503 and 429 as expected. The link checker verified 41 distinct local URLs, fragments, canonical presence, the three intentional technology-list corrections and all 21 public assets against their original bytes.
- No unexpected page errors, console errors or failing responses in the browser walkthroughs. Intentional WebGL context-loss messages were excluded. Browser testing used Chrome on this computer with emulated sizes and touch input.

## 9. Remaining limitations and review

Physical phones and tablets, Safari, Firefox, assistive technology, live delivery and long-duration GPU memory profiling remain untested. The draft requires a configured email client. Desktop cold-start stalls, slower fallback changes and the résumé discrepancy are the main review items.

Chrome sometimes dropped the page-level reduced-motion override during pagehide, shifting the restored position by the 22 svh hero tail. With a browser-wide reduced-motion flag, exact scroll restoration passed for the first and last project on desktop and 320 px. Normal motion returned to the correct project, though native smooth restoration at 320 px was still settling at 550 ms in one sample. No custom scroll hijacking was added.

Stopped at local review.
