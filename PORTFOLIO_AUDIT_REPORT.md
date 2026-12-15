# Portfolio audit and redesign preparation

**Phase 1 · 15 December 2026 · Dhanush · Personal-Portfolio-Website**

## 1. Executive summary

Keep the Next.js portfolio and its public URLs. The strongest material is already here — two working demo destinations, five concise architecture flows, a published student paper, a conference presentation and an academic record. The main obstacle is how long visitors wait to see that work. At 390 px wide the first four sections together occupy 5,284 px before Projects. Achievements alone occupies another 4,886 px.

**Recommended decision for review** — bring selected work forward, fold achievements into Education and Research, and retire the standalone binary search exercise from the homepage. Make SkillGraph the place to explore algorithms. Preserve all eight project URLs. Use one progressively loaded sky scene behind accessible HTML. Keep the existing SVG available until the replacement passes accessibility and performance checks.

**Two immediate risks** — both showcase JPEGs exist only in the working tree, and the local build has email delivery disabled. A checkout of HEAD cannot reproduce the current preview. The seven sky references were found in the profile Library, outside both local Git trees.

**Scope and evidence.** I inspected the refined working tree in `release/`, traced the imports, read the source and data, compared local checkouts, exercised the matching local production build at 127.0.0.1 port 3197, checked external destinations and inspected the reference images. The preview runs from the separate `warm/` copy whose 36 JS/JSX files and one CSS file matched the audited source. Measurements are browser CSS pixels. Local results do not certify Vercel. Sections 2–4 describe the inventory, 5–9 separate observations from proposed edits, 10 describes the visual evidence, and 11–16 give the proposal and safety checks. Only this report was added to the repository.

### Baseline before the report

| Item | Observed state |
|---|---|
| Refined checkout | Local `main` at `c80d40f`, one commit ahead of cached `origin/main` at `bc11a2f`. Upgrade added the trefoil, case studies and search lab. |
| History | `bc11a2f` cleaned the architecture, `de9735a` added milestones and a preloader, `4a8e140` introduced the noir design. Cached `origin/backup-architectural-noir` points to `de9735a`. |
| Other checkout | Desktop projects checkout of Personal-Portfolio-Website was clean on `main` at `bc11a2f`. Treat it as an older baseline. No live fetch or upstream synchronization performed. |
| Existing edits | Under `src/app/` — globals.css, page.js, projects/[slug]/page.js. Under `src/components/` — CertificatesSection.js, ContactForm.js, Footer.js, HeroCard.js, Navbar.js, ProjectCard.js, ResearchCard.js. Also `src/data/projects.js`. |
| Existing untracked files | `public/images/ecogene-watch.jpg` and `public/images/skillgraph.jpg`. Both are in use. Preserve alongside those 11 edits before any future branch switch. |

## 2. Current project architecture

Next.js 14 App Router, React 18, JavaScript and JSX. The server renders the content. Ten client entry files handle navigation, motion, the mathematical illustration, certificates, contact and the lab. There is no WebGL renderer in the current homepage.

- `src/app/layout.js` provides metadata, the skip link, main landmark, scrolling provider, progress bar, navigation and footer. The shared layout also wraps detail routes.
- `src/app/page.js` assembles Home → About → Engineering Journey → Skills → Projects (including archive and lab) → Research → Achievements → Contact. Section IDs are public navigation targets. Copy lives both here and in `src/data/`. The roughly 579-line page combines content selection, markup and substantial inline layout styling.
- `src/app/projects/[slug]/page.js` consumes the same project records for static params, metadata, detail text, optional images, links and five ordered architecture flows. Unknown slugs reach the missing-page path. These diagrams are structured HTML, with no separate diagram images to recover.
- `src/app/globals.css` is the single global sheet, roughly 1,493 lines. Variables, shared controls, responsive rules, older selectors and later editorial overrides coexist with component inline styles. The current charcoal, cream, cyan and copper treatment reads well on an opaque surface. Its text colors cannot be assumed legible over clouds.
- The contact boundary is `page.js` → `ContactForm.js` → `/api/contact` → Resend. Credentials stay on the server. There is no need for a scene dependency anywhere in this path.
- There is no separate general utilities package. Projection math lives in HeroCard, search tracing in SearchLab, link handling in Button/Navbar, and validation and throttling in the route and form.

## 3. Complete file and folder assessment

**A** essential to the current contract · **B** useful, keep or improve · **C** removal candidate after checks · **D** unresolved. A candidate can still have live consumers. Section 6 lists the changes required before retirement.

### Repository root and App Router

| Class | File or group | Responsibility and decision |
|---|---|---|
| A | package.json, package-lock.json | npm scripts and reproducible resolution. Keep together. |
| A | next.config.js, jsconfig.json | Strict mode and `@/*` source alias. Preserve module resolution. |
| A | .gitignore, .env.example | Prevent accidental local file inclusion and document configuration. Keep secret values out of client bundles and reports. |
| B | README.md | Retain setup guidance. Correct outdated filter, theme, project and email references, including SendGrid language. Check the MIT reference against the absent root LICENSE before asserting terms. |
| A | src/app/layout.js, page.js, globals.css | Shared shell, main content, design primitives and responsive layout. Move presentation out of inline styles incrementally. |
| A | src/app/about/page.js, achievements/page.js, contact/page.js, experience/page.js, projects/page.js, skills/page.js | Six redirect adapters. Each protects an incoming URL. Preserve targets even if headings change. |
| A | src/app/projects/[slug]/page.js, not-found.js | Eight project destinations and missing-route recovery. |
| A | src/app/api/contact/route.js | POST validation, abuse checks, provider delivery and GET readiness. |
| A | src/app/robots.js, sitemap.js | Discovery rules and 15 generated entries. Review redirect URLs in section 12. |
| B | .next/ and node_modules/ where present in the preview workspace | Generated output and installed packages. Exclude from source inventories and commits. The sibling preview and inspection scripts are outside the repository. |

### All 15 component files under src/components

| Class | File | Consumer and role |
|---|---|---|
| A | Navbar.js | Layout. Hash links, active-section observation, narrow menu, Escape and scroll positioning. |
| B | Footer.js | Layout. Social/contact exits and return to top. Keep an end-of-page exit. |
| B | SmoothScrollProvider.jsx | Layout. Runs Lenis and exposes the optional window scroll controller used by navigation. |
| C | ScrollProgress.jsx | Layout. Spring-driven page progress. Competes with active navigation when both convey position. |
| B | HeroCard.js | Home. Projects a trefoil into SVG with pointer tilt and visibility controls. |
| B | MotionPrimitives.jsx | Home sections. RevealSection, StaggerGrid, StaggerItem and SubtleParallax. Separate reusable grouping from optional motion. |
| A | Button.js, SectionHeading.js | Shared link/button variants and section title hierarchy. Dynamic classes must survive CSS cleanup. |
| A | ProjectCard.js | Featured work, screenshot or text, status, technologies and destinations. |
| B | SkillCard.js | Category list and linked examples. Positional mapping can silently change meaning on reorder. |
| A | ResearchCard.js | Distinguishes the journal entry and presentation. Preserve citations and evidence. |
| B | CertificatesSection.js | Home achievements, milestone filtering and certificate tabs. |
| B | CertificateCard.js | Used by CertificatesSection. Preview, enlarged dialog and document access. |
| A | ContactForm.js | Home contact. Configured form, submission state, direct email and copy alternatives. |
| C | SearchLab.js | Imported by page.js. Interactive trace and exported trace helper. No dedicated route. |

### All data files under src/data

| Class | Files | Consumers and checks |
|---|---|---|
| A | personal.js, social.js | Identity, portrait, logos, contact, résumé and external destinations across the site. Standardize Mangalore/Mangaluru. |
| A | education.js, skills.js | Degree, earlier education and skills consumed by the homepage. Keep dates and skill levels evidence-based. |
| A | projects.js | Cards, archive, detail routes, metadata and sitemap. Preserve slugs. Avoid encoding featured status solely by array order. |
| A | research.js | One IJIRT publication and its ICRICS presentation record. |
| B | achievements.js, certificates.js | Milestones, six records, previews, PDFs and verification links. Some milestone entries are filtered out. |

### All 21 public files including working-tree assets

| Class | Path under public/ | Use |
|---|---|---|
| A | documents/resume.pdf | Download links. Local file served successfully. |
| B | images/dhanush.jpg | About portrait. Keep as an actual identity cue. |
| A | images/logo-mark.png, images/logo.png, favicon.ico | Brand and metadata paths. favicon.ico and logo.png have identical SHA-256 bytes. Distinct URL consumers justify preserving both paths. Check actual icon format in target browsers. |
| D | images/logo.webp, images/logo-mark.webp | No current project path consumers found. Check external hotlinks and design-source intent before retiring. |
| A | images/ecogene-watch.jpg, images/skillgraph.jpg | Slug-derived previews on list and detail pages. 83,400 and 70,196 bytes respectively. Preserve real screenshots and confirm capture provenance before publication. |
| B | certificates/academic/icrics-2026-research-paper-presentation.pdf, certificates/hackathons/aerophilia-prompt-battle-unstop.pdf | Conference and hackathon evidence. Conference PDF also supports Research. |
| B | certificates/technical/ with codechef-java-oop-df72490.pdf, codechef-practice-java-dd1a497.pdf, codechef-python-programming-ab10ad3.pdf, infosys-java-programming-fundamentals.pdf | Four learning credentials linked through certificate data. |
| B | certificates/previews/ | Six WebPs with the same six PDF stems. Referenced by previews. Keep while cards or enlarged views use them. |

## 4. Unused and redundant components

**Verified by import tracing.** All 15 component modules are reachable. No duplicate page implementation, detached component file, second stylesheet, active preloader, LiveBackground or MaterialField was found. Historic commit messages do not establish a live feature. The redirect pages are deliberately short. The skill examples, research milestones and repeat profile metrics overlap in content.

**CSS candidates** in `src/app/globals.css` are approximate working-tree line ranges. No corresponding current markup was found for the named legacy selectors. Remove only individual unmatched rules after checking generated names, states and breakpoints.

| Class | Location | Reason and dependency boundary |
|---|---|---|
| C | Around 115, .scroll-reveal and around 1226, .about-stagger | Current wrappers use MotionPrimitives. No matching class consumer identified. |
| C | 333–403 and 430–460, old hero layout, metadata and portrait rules | Current name and composition use .aural-hero-* and separate About styling. Protect the active .hero-social-group and .hero-social-link near 404–429. |
| C | 582–690, .interactive-skill-* and related legacy interaction selectors | SkillCard renders .study and simple links. No interactive skill widget remains. |
| C | 1251–1277, .tech-stack-* and orphan .aural-telemetry-grid / .aural-about-grid breakpoint rules | Current skill and About markup no longer emits these names. Check grouped selectors before editing. |
| B | .section-title around 245 and 1363, early hero declarations and late overrides around 1307–1370 | Cascade overlap. Later rules depend on earlier base properties. Consolidate by comparing computed styles, preserving .lab and .study until their consumers change. |
| D | achievements.js journal and conference milestones | CertificatesSection excludes milestone-journal and milestone-conference. Research uses research.js. Verify no other consumers before merging stale records. |

No evidence supports deleting an entire stylesheet. A literal string search alone would also miss classes assembled by Button and image paths assembled from slugs.

## 5. Unnecessary features

**Binary search.** SearchLab.js demonstrates a real algorithm. It uses 15 sorted values, seven preset targets including absent 40, a step status, Back, Next step and Reset. That is useful teaching material. Its position after the project archive introduces a second task immediately before the publication. SkillGraph already offers a stronger reason to explore a trace in context. I recommend removing the homepage lab after approval. Reconsider only if a self-contained teaching demonstration becomes an explicit portfolio goal.

**Motion.** HeroCard.js creates 144 SVG ellipses, computes projected cross sections and limits geometry updates to about 20 per second. Animation requires a fine pointer, width of at least 800 px and no reduced-motion preference. Visibility and document state gate work. This is useful lifecycle logic. It does not provide a reusable cloud renderer, lighting model or navigable camera. The portrait also moves about 15 px on larger screens, the progress bar uses a spring, and Lenis schedules animation frames. Stacking these effects with a camera would create competing motion. No CPU or GPU benchmark was taken.

**Navigation and cards.** Home/logo, skip link, mobile menu, archive disclosure, source/demo links and contextual return links each solve a navigation task. Retain those functions. The eight-item menu, repeated hero/About actions and a full certificate browser give secondary material equal prominence. No separate global cursor follower or loading gate needs removal.

## 6. Recommended feature removals

All entries are proposals. No removals were made.

| Priority | Change after review | Dependencies and safe boundary |
|---|---|---|
| 1 | Retire the homepage algorithm lab | Remove SearchLab import and render in page.js together, then its module and dedicated .lab rules if unused. The exported trace may be consumed by external QA scripts. Preserve tests with the exercise if moved. No route, API or SkillGraph dependency identified. |
| 2 | Fold achievements into existing sections | Retain #achievements and /achievements, certificate URLs and research evidence. Remove the extra menu item only once the anchor and active-section logic work. Remove filter controls only if all evidence remains discoverable. |
| 3 | Reduce repeated metrics and About buttons | Keep a visible résumé link and project jump. Keep first-year CGPA once with its time period. Do not remove personal.js fields used by metadata or other views. |
| 4 | Remove redundant progress and portrait motion | Unwire ScrollProgress from layout and SubtleParallax from page.js if testing confirms a calmer reading experience. Keep portrait, content wrappers and keyboard focus. Check remaining Motion imports first. |
| 5 | Supersede the trefoil on the sky homepage | Keep HeroCard through prototype and fallback evaluation. Once a lightweight fallback exists, retire its import, markup and dedicated rules together. Two unrelated moving subjects dilute the sky composition. |
| 6 | Clean legacy CSS and stale docs | Apply section 4 checks, visually compare routes and states, verify external logo paths. Retain README setup instructions. |

## 7. Content simplification recommendations

These are proposed editorial notes, with no changes to the site. Keep public links beside the relevant project. The **role** column is the limit of what projects.js supports. Seven entries say only “Code implementation.” Do not infer authorship of a database, model, UI or integration from the stack. Obtain one verified task for each before writing stronger first-person claims.

| Project and proposed short copy | Role supported by current record | Main technologies | Destinations |
|---|---|---|---|
| **EcoGene Watch** maps water-quality readings across Karnataka with dates and sources. Our team presented it at the college Demo Day. | Academic team, contributed code. Specific feature unknown. | Next.js, React, Supabase, PostgreSQL | [GitHub](https://github.com/valarxdhn/Eco-gen) · [Demo](https://ecogene-watch.vercel.app/) |
| **SkillGraph** lets students step through algorithms and check explanations against cited documentation. | Independent project in progress, code implementation. | Next.js, React, JavaScript, AI APIs | [GitHub](https://github.com/valarxdhn/Skill-graph) · [Demo](https://skillgraph-gilt.vercel.app/) |
| **Sustainable Bharat Supplier Intelligence** compares synthetic supplier profiles using sustainability indicators. | Prototype, contributed code. | Python, FastAPI, SQLAlchemy | [GitHub](https://github.com/valarxdhn/prediction) |
| **Mithya AI** brings several AI providers into a single streaming chat interface. | Developed the personal chatbot and integrated AI models. | Next.js, React, Tailwind CSS | [GitHub](https://github.com/valarxdhn/ChatBot) |
| **ROUTELESS** simulates a journey with stops and passenger updates using generated locations. | Experimental simulation, contributed code. | Leaflet, simulated GPS | [GitHub](https://github.com/valarxdhn/prompt-battle) |
| **Dynamic Train ETA** explores how checkpoint updates affect arrival estimates. | Code implementation listed. Verify scope and evidence before featuring. | Python, data analysis, transit algorithms | No repository or demo supplied |
| **VoltCharge** helps users find EV charging stations and book slots. | Code implementation listed. | JavaScript, REST APIs, database work | [GitHub](https://github.com/valarxdhn/SKILL-LAB-PROJECT-) |
| **CampusLoop** supports event discovery and publishing for campus groups. | Code implementation listed. | Supabase, PostgreSQL | [GitHub](https://github.com/valarxdhn/CampusLoop-) |

**Case studies.** Lead with EcoGene Watch and SkillGraph. Each has an interface to inspect and a meaningful design question, respectively the scope of a dated measurement and the reliability of a generated explanation. Keep one sentence on each limitation. For the next three retain the flow and a short constraint on their existing detail URLs. For archive entries keep the summary, role and supported links. Reuse the five ordered flows. A repeated challenge, implementation, lesson, limit and next-step essay on every page adds little. Do not claim verified coverage, real supplier accuracy, live GPS or operational railway predictions.

| Location | Proposed editorial treatment |
|---|---|
| layout.js, Navbar.js, Footer.js | Prefer “Dhanush · Computer Science Engineering student” in identity text. Keep clear “Projects”, “Résumé” and “Contact” actions. Use the logo as the Home shortcut while retaining an accessible name. |
| page.js #home, #about and personal.js | Lead with Dhanush and the student role. Suggested About copy — “I’m studying Computer Science and Engineering at Sahyadri College of Engineering and Management. My projects explore software development, algorithms and AI.” Choose one city spelling. Verify the current year of study when updating. |
| #education, education.js | Lead with B.E. CSE, 2025–2029, Sahyadri and first-year CGPA 8.85. Keep Government PU College, Venuru and Government High School, Kokrady in compact dated rows. Avoid repeating 2025 enrolment and the full 2026 research summary. |
| #skills, skills.js, SkillCard.js | Group tools by use and distinguish active study from demonstrated use. Link evidence by stable category key. Omit empty example space. Keep the concise list presentation. |
| #projects and archive | Replace the list of five topic areas with direct project summaries. Label prototypes and team work explicitly. Keep screenshots uncropped where interface evidence matters. |
| #research and research.js | Use one shared title, “AI-Powered Rural Student Dropout Early Warning System with Explainable Predictions, SMS Alerts, and Government Scheme Recommendations”. Explain it once in plain language. Cite [IJIRT 206803](https://ijirt.org/article?manuscript=206803), vol. 13, pp. 509–513, 2026. Separately label the ICRICS presentation at Srinivas Institute of Technology, 11–12 May 2026. Avoid implying two publications. Replace the future indexing promise with a record if one exists. Verify author role, review and defense claims independently. |
| #achievements, certificates.js | Keep the hackathon and relevant credentials behind a concise disclosure. Use issuer, credential, year and document link. Avoid repeating CGPA and the paper as independent achievements. |
| #contact, ContactForm.js, missing pages | Use one primary contact action with a direct address. Keep clear validation, copy, retry and delivery-state text. Preserve the missing-page return path and detail-page back link. |

## 8. Text placement and UI issues

**Measured or reproduced** and **editorial judgment** are distinguished below. No overlapping hero text and SVG, global horizontal overflow or off-screen heading was reproduced in the measured widths. Avoid creating fixes for hypothetical clipping.

| Evidence | Exact location | Finding and proposed check |
|---|---|---|
| Reproduced, high | CertificatesSection → CertificateCard.js, Java Programming Fundamentals preview | Dialog opened while focus remained on the triggering preview button. Escape left the dialog open. Move focus inside, contain Tab, support Escape and restore focus. Keep the PDF reachable directly. |
| Source, medium | CertificatesSection.js category controls | Tab semantics and selected state are present without complete arrow-key tab behavior. Implement a full tab interaction model or use ordinary filter buttons with pressed state. |
| Reproduced, medium | Navbar.js Projects on 320 px, globals.css section[id] | Section top landed at about 160 px. A strip of Skills remained visible below the header before the Projects background and its own padding. Lenis offset −80 and CSS scroll margin 80 are a plausible double allowance. Measure both navigation paths against one header offset. |
| Measured, medium | page.js #home, HeroCard.js | At 390 px the hero is 980 px tall. The illustration starts low in the screen and the full composition requires scrolling. Identity and actions remain readable. Define a portrait framing separately. |
| Editorial | #about → #education | Portrait, metrics and secondary buttons repeat the opening actions. The timeline then restates part of the records below. Shorten the biography and align dates and results to one reading column. |
| Source and editorial | #skills, SkillCard.js | Example arrays have two, zero and two links. Uneven card endings reflect the data. A uniform empty footer would imply missing links. Allow the middle group to finish naturally. |
| Editorial | #projects, ProjectCard.js, projects/[slug]/page.js | First two projects have UI images, remaining entries rely on text. Long Sustainable Bharat and archive titles wrap more than Mithya AI. Keep links with summaries and preserve full titles on detail pages. Do not manufacture screenshots to equalize height. |
| Editorial | #research, ResearchCard.js | The long paper title reappears in conference prose, displacing evidence links. Put journal and presentation dates under one title. |
| Measured | #achievements, CertificateCard.js | Tablet column collapse produces especially tall previews. Keep a restrained preview size and make full-size viewing optional. |
| Limited evidence | #contact and Footer.js | Direct-email state renders. The configured form, long provider errors and successful-send layout require a separate configured test. Check wrap of the address and status at zoom. |

## 9. Responsive design findings

Browser viewport height 850 px. Measurements below are section heights rounded to whole pixels, with the earlier-projects disclosure in its default state. These figures include padding. Scrollbars consumed 15 px of width.

| Width | Hero | About | Education | Skills | Projects | Research | Achievements | Contact |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1440 | 730 | 754 | 1392 | 837 | 2476 | 1349 | 2127 | 655 |
| 1024 | 730 | 669 | 1307 | 779 | 2289 | 1235 | 2802 | 646 |
| 960 | 730 | 679 | 1293 | 765 | 2896 | 1211 | 2788 | 637 |
| 768 | 841 | 1017 | 1259 | 1082 | 3677 | 1166 | 5763 | 674 |
| 390 | 980 | 1134 | 1717 | 1453 | 3504 | 1659 | 4886 | 1166 |
| 320 | 1018 | 1278 | 2042 | 1532 | 3686 | 1866 | 5063 | 1166 |

- **Tablet is the strongest outlier.** Achievements takes 6.8 viewport heights at 768 px, longer than it does on a phone. Inspect the credential grid and unconstrained preview scaling first. That is a likely cause, pending a controlled CSS test.
- **Mobile reading order.** At 320 px the visitor passes 5,870 px before Projects. Keep the hero jump. Reduce duplicate education and profile material and bring Skills after work.
- **Detail routes.** All eight were measured at 1440, 768 and 320 px. No page-wide overflow or out-of-bounds visible h1–h3, paragraphs, links, buttons, summaries or list items were flagged. This checks boundaries, not every pairwise collision, font-loading state or zoom setting.
- **Coverage limits.** Browser resizing does not establish touch performance, physical iOS/Android behavior, screen-reader quality, forced colors or 200–400% zoom. Recheck keyboard-only navigation, expanded content and real devices in the next test phase.

## 10. Generated visual asset inventory

**Verified location.** Neither checkout contained the numbered sky images. The five numbered files are in the profile Library’s **Sky Portfolio References** folder. Two additional related images are in the profile folder. I opened all seven individually in a comparison view and measured the decoded dimensions. Section assignments are proposals. The two unnumbered frames are supplementary.

| Filename | Pixels | Observed composition | Suggested section and production use |
|---|---|---|---|
| 01 - image.webp | 1672 × 941 | Close cliff entering from left, sun through a twisted tree, ferns, hanging vines, isolated rocks receding into clouds at right. | About or close approach. Model cliff overhang, roots and fractured underside. Use fern density and backlit grass as material guides. Keep copy away from the falling stones. |
| 02 - Sunlit study island above the clouds.png | 1672 × 941 | A small study setting among trees on the left ledge, another island at middle distance and a wide clear blue right half. | Education. Study furniture sets human scale. Model sparse props, use warm grazing light and reserve the right side for dates. |
| 03 - Lone Tree Island Above the Clouds.png | 1672 × 941 | Broad blue expanse, low warm horizon at left, cloud sea and very small tree island at lower right. | Opening wide shot or pause before Research. Environment, cloud depth, aerial perspective, long-distance silhouette and generous typographic space. |
| 04 - Dhanush Above the Floating Island.png | 1672 × 941 | Dhanush and short role lines on left, navigation top right, scroll cue low left, sunlit tree island on right. | Hero framing guide. Separate the HTML identity from the model silhouette. Test dark type on clear sky. Keep actual student wording and live navigation. |
| 05 - image(1).webp | 1672 × 941 | Complete floating shelf with a tree near the right tip, small detached fragments, exposed strata, trailing foliage and bright cloud banks. | Contact pullback. Model the full island silhouette, mass distribution and detached rocks. Allow clear sky to the left for the action. |
| Floating Basalt Above the Clouds.png | 1672 × 941 | Stepped basalt blocks on the left, angular ledges above clouds and a distant tree island at right. | Projects. Reference for modular rock geometry, weathering, surface roughness, warm rim light and depth between work stops. |
| Windswept Olive Tree on a Floating Island.png | 1672 × 941 | Wind-shaped tree and grass on a high right edge, deeply grooved rock beneath, open clouds at left. | Skills to Research transition. Model trunk lean, leaf clusters and grass direction. Match the sun direction and keep left copy clear. |

**Sufficiency.** Enough to storyboard the flight and establish atmosphere. The views do not establish a single consistent 360° island, scale, UVs, seamless texture maps or a camera path. Before high-detail modeling request front, rear, underside and plan views of the chosen island, a scale guide for the study props, rock and leaf material close-ups, and 9:16 hero and project compositions. Establish one sun direction and cloud altitude across the shots. Confirm rights to any externally sourced models, textures and WebPs. Keep the references as art direction. No image needs to be stretched behind a page section.

**Reference comparison.** The [Skyfield preview](https://threeui.com/skyfield) presented a full-screen preview video. A sampled view placed a close, irregular, vegetated rock mass against blue sky with a small right-side text block and more distant fragments. Adapt the changing scale and negative space. Increase type size for long student content. The preview does not establish which renderer, shaders or libraries the original uses.

## 11. Future 3D implementation architecture

**Proposal only.** Keep a normal document with one homepage-only client scene. The camera follows the reader through one persistent sky, from the distant tree to the study ledge and basalt, then back into open air. Detail pages remain lightweight reading destinations. No mandatory preloader or separate canvas per section.

### Technology choice

| Option | Assessment |
|---|---|
| Three.js directly | Provides scene, cameras, lights, materials, loaders and shader control. Appropriate if the team prefers manual lifecycle and disposal. That work is significant alongside App Router transitions. |
| React Three Fiber on Three.js | Preferred for isolated JSX scene components, shared resources and lifecycle. For the audited React 18 baseline evaluate Fiber 8 with compatible peers. Fiber 9 targets React 19. Check the complete peer matrix before installation. |
| Drei | Optional selected helpers for GLTF, resource loading and level of detail. Avoid adding its own scroll container around the existing document. Test transparency and draw-call cost before adopting cloud helpers. |
| Native scroll with a single progress mapping | Preferred first prototype. Use measured section bounds, normalized local progress and a camera spline with explicit look targets. Keep links, browser restoration, scrollbar, touch and keyboard native. |
| GSAP ScrollTrigger | Consider only if precise multi-step sequencing or synchronized pinning proves necessary. Create one scoped timeline, refresh geometry after fonts/resize and revert on unmount. Avoid a second scroll controller. |
| Framer Motion and Lenis | Retain Motion selectively for HTML transitions. Evaluate native scroll without Lenis before committing to the camera. Multiple smoothing layers cause delayed focus, hash drift and difficulty reversing motion. |
| Existing HeroCard | Reuse reduced-motion, visibility and pointer eligibility decisions. Its SVG projection has no world depth, cached mesh assets, atmosphere or free camera. |

Technical reading — [Fiber compatibility](https://r3f.docs.pmnd.rs/getting-started/installation), [on-demand rendering](https://r3f.docs.pmnd.rs/advanced/scaling-performance), [Drei ScrollControls](https://drei.docs.pmnd.rs/controls/scroll-controls), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Three.js KTX2Loader](https://threejs.org/docs/#examples/en/loaders/KTX2Loader).

### Suggested boundaries for later work

| Proposed module | One responsibility |
|---|---|
| Existing app/page.js plus section components | Server-render headings, copy, projects, research, forms and native anchors. Remain fully usable without the scene. |
| SkyExperience.jsx | Client boundary for lazy import, support checks, preferences, failure recovery and a single canvas. Keep this out of layout.js to avoid costs on every project route. |
| chapters.js and useChapterProgress.js | Map stable anchors to camera position, target, text exclusion zones and asset needs. Recompute bounds after disclosure changes, text reflow and orientation changes. |
| CameraRig.jsx | Interpolate position and look direction smoothly, clamp pointer offsets, avoid abrupt roll, and land at the correct pose after hash jumps and history navigation. |
| Atmosphere.jsx and CloudField.jsx | Share a sun vector, exposure, atmospheric scattering and depth haze. Render a persistent horizon and clouds at multiple distances. |
| Island.jsx, Vegetation.jsx, ProjectObjects.jsx | Share compressed geometry and materials. Instance fragments and foliage. Give only selected, meaningful project objects hit areas. |
| SceneQuality.js and fallback UI | Choose a quality tier, observe frame health, suspend hidden rendering and recover from missing assets or lost WebGL context. |

**Production approach.** Block out the route with simple geometry before making detailed meshes. Use glTF/GLB with authored underside geometry, baked ambient occlusion, normal and roughness maps, mipmapped KTX2 textures and tested mesh compression. Keep the far cloud layer inexpensive. On capable devices evaluate local volumetric density fields rendered at reduced resolution with bounded sampling. Use layered depth-tested cloud volumes or billboards at lower tiers. Keep the camera above a persistent cloud deck. Different near, middle and distant speeds should come from true perspective. Reuse a few natural stones and trees at varied scales. Avoid unrelated floating symbols.

**Interaction and reading.** Keep HTML in reading order above the scene. Compose subject and type into opposite parts of the frame. Use a local contrast backing when moving light would violate readability, targeting 4.5:1 body and 3:1 large text. Test intermediate frames as well as endpoints. Keep interactive model hotspots optional and mirror every action with a named, focusable link. Let users scroll over the canvas, tap links and select text. Disable pointer tilt on touch. Pause camera input during modal and form interaction. Provide a persistent motion preference. Reduced motion should use stable poses without fly-throughs. Unsupported devices get a simple sky treatment with complete HTML.

**Performance acceptance proposal.** Ship useful HTML first. Defer 3D loading until the initial content paints. Load the nearest island first, prefetch one upcoming group and release unused resources. Cap pixel ratio conservatively, start mobile at 1, reduce shadows, particles, transparency and texture sizes before degrading readability. Invalidate on scroll, interaction and settling, then stop drawing at rest. Pause in hidden tabs. Profile frame time, draw calls, GPU memory trends, transfer and long tasks during repeated forward/back travel. Aim for 16.7 ms on desktop and 33 ms on a representative midrange phone during motion. These are design targets, with no current WebGL benchmark. Fall back automatically if the budget cannot be sustained.

## 12. Existing functionality that must be preserved

Statuses apply to the stated scope. External checks establish that destinations opened with matching titles. They do not validate repository ownership, sign-in flows or demo internals.

| Feature | Status | Evidence and preservation requirement |
|---|---|---|
| Homepage and missing project | Working | Local / returned 200, unknown project slug returned 404. Preserve skip link and recovery navigation. |
| Redirect pages | Working | Local 307 responses from /about → /#about, /skills → /#skills, /experience → /#education, /projects → /#projects, /achievements → /#achievements and /contact → /#contact. |
| Featured details | Working | Local 200 for /projects/ecogene-watch, /projects/skillgraph, /projects/sustainable-bharat, /projects/mithya-ai and /projects/routeless. Five “How it works” flows. |
| Earlier details | Working | Local 200 for /projects/dynamic-train-eta, /projects/voltcharge and /projects/campusloop. Keep archive disclosure and back links. |
| GitHub | Working | Profile and seven project repository titles loaded. Preserve exact trailing hyphens for VoltCharge and CampusLoop. No Dynamic Train ETA URL was supplied. |
| Demos and IJIRT | Working | EcoGene Karnataka Water Quality, SkillGraph Concept Atlas and matching IJIRT 206803 paper opened. Other project records have no demo configured. |
| LinkedIn, shortened link, certificate issuer checks | Not verified | Anchors present. Destination identity and third-party verification outcomes need independent confirmation. |
| Résumé | Working | /documents/resume.pdf served 77,697 bytes with PDF signature. Content currency and device download UI were not assessed. |
| Credentials | Partially working | Six local PDF/preview pairs present. Java preview opened. Individual issuer validity and every PDF download unverified. |
| Mobile navigation | Partially working | Menu opened and Projects updated the hash and reached the section. Excess offset reproduced. Retest direct loads, back and focus after scroll. |
| Certificate Escape dismissal | Broken | Enlarged Java preview stayed open after Escape, trigger retained focus. |
| Accessibility overall | Partially working | Skip link, landmarks, headings, menu state, reduced-motion logic and lab status present. Dialog and tab keyboard gaps remain. No formal conformance claim. |
| Binary search | Not verified | Trace and control paths read. Previous test totals were not reproduced during this phase. |
| Contact UI | Partially working | Direct-email fallback rendered. Configured form success, clipboard permissions and delivery were not exercised. |
| Contact validation and throttling | Working | Local GET 200 with configured false. Empty JSON and honeypot POST each returned 400. Valid local input returned 503 with missing provider key. Fourth request returned 429. No mail sent. |
| Email integration and production environment | Not verified | Server contains Resend delivery and response checks. No provider success, inbox receipt or production secret configuration established. |
| Metadata and discovery | Partially working | Metadata and project generation exist. robots.txt and sitemap.xml returned 200. Six sitemap entries redirect. Canonical production domain needs confirmation. |

### Backend and SEO guardrails

- `src/app/api/contact/route.js` checks JSON type, parsing, botcheck, trimmed name 2–100, email format and length up to 120, subject 3–150 and message 15–3000. Preserve 415, 400, 429, 503, provider 502 and success handling. Rejection or missing provider confirmation must never be shown as success.
- Preserve server-only `CONTACT_EMAIL_API_KEY` and optional `CONTACT_RECIPIENT_EMAIL` and `CONTACT_FROM_EMAIL` defaults. Verify sender authorization and recipient delivery later with permission. The statically rendered home can reflect a different configuration from the runtime GET after an environment change. Compare both in a configured preview.
- Three requests per IP per 60 seconds are tracked in a process-local Map. Empty or invalid submissions also consume the budget. Multiple server instances can disagree, old keys can accumulate, and forwarded IP trust depends on the host. Review trusted proxy behavior and bounded shared enforcement if exposure warrants it.
- The configured base is [personal-portfolio-website-self-ten.vercel.app](https://personal-portfolio-website-self-ten.vercel.app). Reconcile it with the intended production domain before altering layout metadata, page canonicals, Open Graph, robots or sitemap together. Keep redirects for visitors. Prefer canonical 200 pages in the sitemap, and use actual update times where available instead of assigning a new date to every record.

## 13. Dependencies that can potentially be removed

Installed versions below come from the matching preview. All six direct runtime dependencies have consumers. No package installation or removal is justified by unused imports alone.

| Package | Version | Decision |
|---|---|---|
| next | 14.2.35 | A. App Router, metadata, images, routing and server responses. Evaluate framework support separately before future release. |
| react and react-dom | 18.3.1 | A. Component and rendering baseline. Keep aligned with Fiber peer requirements. |
| lucide-react | 0.460.0 | B. Shared icons in controls and content. Removing SearchLab does not remove this dependency. |
| lenis | 1.3.27 | Conditional C. Only after replacing SmoothScrollProvider and checking Navbar, footer behavior, native hashes, keyboard and back restoration. |
| framer-motion | 14.14.0 | Conditional C. MotionPrimitives and ScrollProgress remain consumers. Remove only if both and all remaining imports are superseded. |

No Three.js, Fiber, Drei or GSAP direct dependency is currently present. The npm scripts are dev, build, start and lint. No test script or checked-in test suite was found. The lint script calls next lint without a committed ESLint setup. Treat earlier external test numbers as historical. This audit used the existing build, with no fresh lint, rebuild, package audit or Lighthouse score.

## 14. Recommended final portfolio structure

Seven content stops can share a smaller number of physical objects. Keep section order and keyboard order aligned.

| Stop | Content | Camera and reading position |
|---|---|---|
| 1 · Hero | Dhanush, CSE student, selected work and résumé | Open with 04 framing, tree to right and type left. |
| 2 · About | Two short personal sentences and optional portrait | Approach the 01 cliff, leaving the right clear. |
| 3 · Education | Current degree, first-year result, earlier study and optional records | Settle beside 02 study ledge. Preserve #education and a nested #achievements target. |
| 4 · Projects | Two visual leads, three short entries, earlier archive | Pass basalt shelves. Hold the camera still while reading, with normal links to detail pages. |
| 5 · Skills | Grouped technologies, learning and evidence | Move past a single tree or ledge. Use readable HTML lists. |
| 6 · Research | One citation, one presentation and evidence | Transition to 03 open sky. Keep dense text away from the brightest cloud edge. |
| 7 · Contact | One primary action, fallback address and social exits | Pull back to 05 with the complete island visible. Stop motion while typing. |

Keep the Home shortcut, skip link and mobile menu. A compact main menu can prioritize About, Projects, Research and Contact while leaving Education and Skills reachable by direct anchors and keyboard navigation. Keep the same information available in reduced-motion mode.

## 15. Risks and unresolved questions

| Priority | Evidence or uncertainty | Decision needed before release |
|---|---|---|
| Critical | Refined edits and two required images are outside HEAD. Cached branches differ. | Confirm the authoritative working tree and preserve its full state before any synchronization. |
| High | Production host and delivery settings are unresolved. | Confirm domain ownership, provider readiness, canonical identity and receipt through a controlled test. |
| High | Seven contributions are generic, and project titles do not always match repository names. | Ask for one specific implemented task per project, confirm individual/team attribution and verify the train project evidence. |
| High | Bright skies and motion can hide text or impair navigation. | Require contrast, keyboard, reduced-motion and no-WebGL acceptance before approving a full scene. |
| High | No measured GPU budget, alternate island views or production meshes. | Confirm intended framing, mobile target and asset rights. Prove one island and cloud transition on a real phone. |
| Medium | Research, certificate and academic information is time-sensitive. | Verify author role, conference wording, dates, current academic year and résumé freshness. |
| Medium | No committed repeatable QA harness. | Establish lint and route, form, link and accessibility tests before large visual changes. |

## 16. Prioritized implementation roadmap

**The following work begins only after review and approval.**

1. **P0 — Protect the baseline.** Confirm the correct checkout, preserve all local edits and both screenshots, record current route contracts and settle domain and environment questions. Exit when a clean reproduction includes both images and every public route.
2. **P0 — Establish test coverage.** Capture browser baselines for all eight detail routes, anchors, credentials, contact states and résumé. Add repeatable lint and validation checks. Resolve dialog focus, tab navigation and duplicate anchor allowance independently of visual changes.
3. **P1 — Approve the content cut.** Verify contributions, simplify project text, retain the five flows, move Skills below Projects, consolidate achievements and decide on SearchLab. Confirm every prior link continues to land on useful content.
4. **P1 — Storyboard desktop and portrait.** Map the seven stops to one island group, mark text-safe areas, define camera and lighting continuity, and obtain missing model views. Review the complete scroll path before detailed art production.
5. **P2 — Test one short 3D passage.** Prototype the wide hero to study ledge in isolation. Compare native scroll, demand rendering, fallback readability, motion preferences and phone frame times. Proceed only if the document remains usable throughout loading and failure.
6. **P2 — Expand incrementally.** Add compressed assets, depth layers, restrained interactions and chapter poses. Retire legacy effects and conditional dependencies only after verifying their last consumers. Keep detail pages independent.
7. **P3 — Release review.** Repeat the six-width audit, zoom, screen-reader, real-device, slow-network and context-loss tests. Run lint, automated tests and production build. Verify preview metadata, mail receipt, external destinations and rollback readiness. Any publication requires a later authorized release phase.

**End of Phase 1.** No redesign, dependency change, deletion, Git commit, push or deployment was performed.
