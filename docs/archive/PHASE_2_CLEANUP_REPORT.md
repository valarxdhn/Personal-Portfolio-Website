# Phase 2 cleanup and content refinement

**Dhanush · 15 December 2026 · Local working tree**

The homepage now runs Hero → About → Education → Projects → Skills → Research → Contact. Project details, the contact backend, the SVG hero and existing colour tokens remain. The project is ready for design review. No Skyfield implementation, production changes or Git publication occurred.

## Safety and comparison baseline

I read all 16 sections of PORTFOLIO_AUDIT_REPORT.md and matched its complete text to the Phase 1 report. The repository is the **release** checkout under new-chat-3 on **main**, HEAD `c80d40f7e956eea4e9c986d07afdb33fc737273f`. No checkout switch, stash, reset, commit, push or deployment was performed.

Before editing I saved **../phase2-recovery.zip** outside the repository and verified all 66 file contents byte for byte. This includes the 11 previously modified source files, the audit report and the untracked ecogene-watch.jpg and skillgraph.jpg. The archive also records HEAD and the initial Git status. It is a working-tree snapshot, with Git history retained in the existing repository. For recovery, extract it separately and compare the desired files before restoring. Avoid resetting the checkout to HEAD because that would lose the earlier refinements.

The following changes are measured against that snapshot. Git status also shows earlier work, including ContactForm.js and HeroCard.js. Both are unchanged by Phase 2. All 21 public files match the backup. The two project images are still untracked and should accompany any future source commit.

## Removed files and consumers

| Removed path | Dependency check and replacement |
|---|---|
| src/components/SearchLab.js | Only the homepage rendered it. Removed its import, exercise and .lab styles. The external test script used its trace function, so I ran its 86 cases first. SkillGraph retains its own algorithm explanation. |
| src/components/ScrollProgress.jsx | Only mounted in layout.js. Retained active section indication. Removed the spring and progress CSS. |
| src/components/MotionPrimitives.jsx | page.js was the only consumer. Static HTML replaced the reveal, stagger and portrait parallax wrappers. The portrait remains. |
| src/components/SmoothScrollProvider.jsx | layout.js mounted the provider. Navbar.js used its global controller. Removed the controller path, tested native anchors, then removed the unused provider. |
| src/data/achievements.js | CertificatesSection was the only importer. The excluded publication and conference entries already exist in Research. The first-year CGPA lives in Education. Team Ideators participation and its PDF remain in the certificate archive. |

The search exercise, animated progress line, gliding navigation marker and extra animation wrappers have no remaining consumers. After testing native navigation, npm removed Lenis and Framer Motion, along with motion-dom and motion-utils. The lockfile was updated in place. The remaining direct packages are Next.js 14.2.35, React and React DOM 18.3.1, and lucide-react 0.460.0. No 3D packages were installed. The initial dependency tree was copied from the existing preview after matching both lockfiles. No clean network installation was attempted.

## Content and layout

- **src/app/page.js and layout.js** — Kept App Router, server-rendered HTML, the skip link and the existing trefoil. The logo provides Home. The six navigation links match the following six sections. The hero retains Projects and résumé actions. Removed repeated profile buttons, achievement counters and duplicate biographical copy. The homepage source fell from 579 to 170 lines.
- **Education and credentials** — Combined the degree, first-year score and two earlier results in one timeline. Preserved all six certificates, PDF links, issuer verification destinations and preview images behind a native disclosure at #achievements. Removed the category tabs and unused category export. The former /achievements redirect still reaches that disclosure.
- **Projects** — ProjectCard.js and data/projects.js display a short description, contribution, technologies and available destinations. Five featured projects and three earlier projects keep their existing slugs. The detail page keeps five ordered architecture flows, implementation context, limits and a return link. Removed repeated design questions, lessons and speculative next steps. No attribution was expanded. Seven records say “Code implementation”. Mithya AI specifies personal chatbot development and AI model integration. Dynamic Train ETA still has no supplied repository or demo.
- **Skills and research** — SkillCard.js resolves examples from explicit project slugs in skills.js instead of array positions. ResearchCard.js and research.js present the IJIRT paper once and distinguish its ICRICS presentation. The citation, announcement and certificate remain accessible. Removed speculative indexing text. Standardized the displayed city to Mangaluru in personal.js.
- **Contact** — Shortened the introduction while retaining the existing form and fallback. ContactForm.js and api/contact/route.js match the backup byte for byte. No secrets or environment settings were changed.
- **Styling** — globals.css fell from 1,493 to 600 lines. Removed legacy hero, interactive skill, old grid, milestone, certificate overlay, About animation, tech stack and search selectors after checking their consumers. The root design token block matches the original. Updated section spacing, portrait sizing, title wrapping, skill columns, project rows and compact credential controls. Retained button variants and reduced-motion rules.
- **Navigation and keyboard** — Navbar.js uses native section links with a single 65 px allowance for the sticky header. The mobile menu closes on selection and restores focus on Escape. Footer.js respects CSS scrolling preferences. CertificateCard.js uses a native modal dialog, a visible close control and focus restoration. The simple HTML structure leaves room for a later homepage-only scene without coupling it to forms, detail routes or SEO.

## Verification

| Check | Result | Evidence |
|---|---|---|
| Recovery and data integrity | Passed | Compared the snapshot, public assets, project slugs, titles, roles, technologies, links and flows. |
| Baseline tests | Passed before removal | Original workspace verify.cjs passed 36 source modules, 86 search cases, 10 isolated contact checks and 15 sitemap entries. |
| Remaining tests | Passed | Ran the workspace checks with just the retired search block omitted. All 31 JS/JSX modules and alias imports, 15 sitemap entries, referenced media and 10 isolated contact cases passed. There is no npm test script. |
| ESLint | Passed | The existing workspace lint.cjs runner used ESLint with Next Core Web Vitals on all 31 modules, with no final diagnostics. Fixed a link rule during cleanup. The repository has no standalone ESLint configuration. |
| Client contact handling | Passed in isolation | Eight validation cases, including malformed addresses, plus three simulated success, provider rejection and network failure cases. No external email sent. |
| External links | Partial | Browser titles matched the GitHub profile, seven repositories, both demo landing pages, IJIRT paper and both issuer verification portals. The LinkedIn profile and shortened announcement led to LinkedIn surfaces. Their exact signed-in destinations remain unverified. No credential verification submitted. |
| Production build | Passed | npm run build on Next.js 14.2.35 generated 21 of 21 pages. Homepage first-load JavaScript was reported as 108 kB. Served the final build at http://127.0.0.1:3207/. |
| Routes | Passed | Homepage and all eight detail URLs returned 200. Unknown slug returned 404. /about, /skills, /experience, /contact, /achievements and /projects returned 307. Sitemap, robots, résumé and contact readiness returned 200. |
| Links and assets | Passed locally | 41 distinct local URLs checked, including optimized images. All rendered internal fragments resolved. All 21 public assets matched original bytes. Résumé starts with the PDF signature. Canonical tags present on homepage and detail routes. Five architecture flows present. |
| Local API | Passed for unconfigured state | GET reported configured false. Empty input and honeypot returned 400, valid input returned 503 and the fourth request returned 429. The fallback showed direct email actions. |
| Browser controls | Passed | The mobile menu opened and closed on Escape with focus restored. Projects aligned at 65.1 px beneath a 64.8 px header. CampusLoop returned to /#projects at 65.4 px. Java certificate preview focused Close, Tab reached the PDF, Escape dismissed it and restored the trigger. No console errors observed on the final test tab. |
| Source hygiene | Passed | git diff --check was clean. No unrelated checkout was modified. |

The eight tested slugs under /projects/ were ecogene-watch, skillgraph, sustainable-bharat, mithya-ai, routeless, dynamic-train-eta, voltcharge and campusloop.

## Responsive evidence

Browser viewport height was 850 CSS pixels. The last column measures the top of the Projects section from the document start with both disclosures closed, including the header.

| Width | Horizontal overflow | Projects starts at |
|---:|---:|---:|
| 1440 | 0 px | 1939 px |
| 1024 | 0 px | 1833 px |
| 960 | 0 px | 1815 px |
| 768 | 0 px | 1843 px |
| 390 | 0 px | 2224 px |
| 320 | 0 px | 2405 px |

With the 65 px header excluded, the 390 px layout now has approximately 2,159 px before Projects, down from 5,284 px in Phase 1. No measured heading, paragraph, link, button, list item or summary extended beyond the viewport. Expanded archives were also checked at 320, 390, 768 and 1440 px. The eight detail pages were checked at 320, 768 and 1440 px during cleanup. The initial browser return test timed out. The final build passed a direct CampusLoop-to-Projects retest.

## Remaining limits

- Real Resend delivery, inbox receipt and the configured browser form were not verified. This local build had no mail provider key. Client and server simulations did not contact a provider.
- LinkedIn requires further verification. A reachable issuer portal does not prove a credential. Demo checks covered landing pages only.
- The build emitted a Webpack cache snapshot warning. The local image optimizer recommended optional sharp. Neither prevented successful builds or image responses. No package was added to suppress those notices.
- Browser resizing does not replace real-device, screen reader or zoom testing. No deployment or production-domain test was performed. The pre-existing canonical host and sitemap redirects remain unchanged.
- Seven contributions still lack specific ownership detail. Keep the factual wording until the author supplies those details. The tests and ESLint runner used here are workspace tools outside the repository.

**Stop point** — Phase 2 ends here. No canvas, new scene, generated artwork, colour changes, TypeScript, push or deployment.
