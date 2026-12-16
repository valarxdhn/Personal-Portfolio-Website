# Phase 3 · Step 2 — Homepage review

The homepage now uses one persistent canvas and one camera across 14 stops. The hero retains its original island. Each section has visible HTML content and its own composition. No push, deployment or commit was made.

## Review path

Open the local production preview at http://127.0.0.1:3237/ and scroll through the page. Try Explore Projects, open a project, then return and check the certificate viewer and contact form. On narrow screens the landscape sits above the text.

| Stop | Scene and content |
| --- | --- |
| Hero | Original island, introduction and navigation |
| About | Three rocky formations at different depths with vegetation |
| Education | Study cabin, desk, books and tree alongside education history |
| EcoGene Watch | Waterfall and sampling buoys |
| SkillGraph | Branching network among the trees |
| Six more projects | Individual smaller scenes with turbines, AI hub, bus, train, charging kiosks and campus buildings in portfolio order |
| Skills | Coloured stacks alongside grouped technology labels in HTML |
| Research | Observatory and telescopes alongside research information |
| Contact | Open sky and lighthouse with contact options and form |

Project text and destinations come from the portfolio data. The new models use stylized, faceted geometry. There are no stock photos or image slots to fill.

## Architecture and performance

Step 1 mounted the scene in the hero. Its baseline report recorded 46 draw calls and about 70,316 desktop triangles or 51,276 mobile triangles. I inspected its renderer, island generation and lighting before extending them.

- The homepage owns the fixed scene. Native scroll and measured section positions determine camera progress. Eased movement, changes in framing and a portrait offset keep the landscape clear of the copy. Links, headings, lists and controls remain in the document.
- The scene reuses the seeded island, vegetation, clouds, mineral textures, fog and lights. Landmark geometry is merged per island. Only nearby groups are shown. Shadows update when the nearest stop changes.
- The renderer retains the 2.3 megapixel budget and device pixel ratio limits of 1.25 and 1.6. Frames are requested on demand. Leaving the homepage removes the scene.
- Reduced motion switches compositions without interpolating the camera. Without WebGL2 the fallback projects one chapter at a time using Canvas 2D. This path can cost more CPU time.
- In a Chrome software WebGL sample the first render issued 47 GL draw calls. A 135 px wheel movement added 46 calls, then zero additional calls over a 350 ms idle interval. A 65 px reduced-motion scroll within a chapter added zero. These browser counts and the Step 1 renderer counters use different instrumentation. They do not establish a frame-rate improvement or predict performance on physical phones.

## Verification

Production build generated 21 of 21 pages. The homepage first load was 107 kB excluding the lazy scene bundle. Next core web vitals lint passed for 37 files. The whitespace check passed with line-ending warnings.

| Chrome viewport | Rendering path | Result |
| --- | --- | --- |
| 1366 × 768 | WebGL2 | All 14 stops reviewed |
| 768 × 1024 | WebGL2 | All 14 stops reviewed |
| 390 × 844 | WebGL2 | All 14 stops reviewed |
| 320 × 680 | Forced 2D fallback | All 14 stops captured and checked for overflow |

The walkthrough checked canvas identity, horizontal overflow, eight project links, the Explore Projects anchor, certificate opening and Escape dismissal, four invalid fields on empty submission and scene removal on project navigation. No WebGL errors appeared at the three WebGL sizes. The first review found stretched windows and missing graph and telescope details. I corrected the geometry, checked bounds for all 12 landmarks, rebuilt and reviewed the updated screenshots. No blank section or old placeholder layout remained.

- All eight project pages, the homepage, résumé PDF, robots and sitemap responded successfully. Six redirects returned 307 and an unknown route returned 404.
- Checked 41 distinct local URLs and fragments, canonical metadata, 15 sitemap entries and 21 public assets. Compared project demo and GitHub destinations with the data. The 15 external targets were inventoried without checking remote availability.
- Syntax, alias checks and ten isolated contact tests passed. Local API checks covered unconfigured status, invalid requests (400), unavailable delivery (503) and rate limiting (429).
- The configured API path remains intact. This preview had no CONTACT_EMAIL_API_KEY. In that case the validated form opens a draft in the visitor’s email app and retains direct email and copy options. Sending the draft requires that app. No live email was sent.

Testing used emulated browser viewports and software rendering. Physical devices, other browser engines, a full screen-reader audit and live mail delivery remain unverified.

## Files for review

- src/app/page.js and src/app/flight.css — chapter structure and responsive presentation
- src/components/ProjectCard.js and src/components/ContactForm.js — project content and contact fallback
- src/components/sky/world.js, still.js, island.js and landmarks.js — camera, rendering, island reuse and new geometry

Stopped for review.
