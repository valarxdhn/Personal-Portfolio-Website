# Sky palette and navigation review

The header sits outside the homepage .flight element. It previously inherited charcoal defaults while a separate transparent header exposed the blue sky at the top. The shared light palette now applies at every scroll position and on every route. No lighting, 3D materials, camera settings or image assets were changed for the colour update.

## Files changed for colour and navigation

- `src/components/Navbar.js` removes inline theme styles, the scroll-based theme switch, duplicate link rendering and conflicting styled-jsx breakpoint rules. Both menus use the same links and aria-current="location". The logo keeps the existing image without its charcoal tile.
- `src/app/globals.css` provides the shared palette, navigation states, footer and detail-page colours, badge and button styles, skip link and certificate backdrop. These variables also reach the 404 page.
- `src/app/flight.css` removes duplicate local colour definitions and conflicting contact overrides. Text fields retain the original translucent white surface.
- `src/components/ContactForm.js` replaces hardcoded success and error borders with matching status variables.

## Exact navigation rules replaced

| Previous rule | Replacement |
|---|---|
| `.sky-header` forced transparent background and border colour with !important | `.sky-nav` uses --bg-primary and --border-subtle at every scroll position |
| `.sky-header .nav-section-link` and `.sky-header a[aria-label="Dhanush - Home"]` forced white with shadow 0 1px 5px #12395c66 | Brand inherits --text-primary, links use --text-secondary. No shadow |
| Header and drawer inline background var(--bg-primary) and inline borders var(--border) or var(--border-subtle) | Shared surface #edf7f9 and divider #365c7040 |
| Logo tile and menu toggle inline var(--bg-secondary) and var(--border) | Unboxed logo. Toggle surface #f4fafb, navy icon and border #365c705c |
| Inline active colour var(--accent), background var(--accent-subtle) and 3px left border | Shared #075367 text on #d9edfa. Inset 3px left indicator on mobile and 2px underline on desktop |
| `.btn-ghost:hover`, `.nav-section-link:hover` forced primary with transparent background, and `.sky-header .nav-section-link:hover` underline | Removed ghost-button classes from navigation. Scoped hover, keyboard focus, pressed and expanded states use #075367 on #d9edfa |
| `.sky-header :focus-visible` 3px #102f45 outline with 4px offset and generic accent fallback | `.sky-nav :focus-visible` 3px #075367 outline with 2px offset |
| Inline desktop display:none, styled-jsx min-width 960px display overrides, global 959px drawer rules and 960px !important hiding | Mobile-first drawer and a single min-width 960px desktop rule |

## Shared theme changes

| Property | Previous | Current resolved value |
|---|---|---|
| color-scheme | dark | light |
| --bg-primary | #17191d | #edf7f9 |
| --bg-secondary | #20242a | #f4fafb |
| --bg-tertiary | #252a30 | #eff8fb, #ffffffad inside .flight |
| --bg-card / --bg-card-hover | #252a30 / #292e34 | #f4fafb / #eff8fb |
| --text-primary / --text-secondary | #eae4d9 / #b6b7b5 | #102f45 / #203e52 |
| --text-muted / --text-inverse | #a3a5a5 / #17191d | #344f60 / white |
| --accent / --accent-hover | #65b9c8 / #83cbd5 | #075367 / #075367 |
| --aqua-light / --accent-light | #91cbd0 | #075367 |
| --accent-subtle / --accent-border | #65b9c810 / #65b9c854 | #d9edfa / #365c705c |
| --border / --border-subtle / --border-hover | #414348 / #34373b / #5c676a | #365c705c / #365c7040 / #075367 |
| --copper / --copper-light | #d88955 / #e49e70 | #103f55 / #783e1c |
| --guide / --sage | #52636b / #92977a | #344f60 / unused token removed |
| --input-bg / --input-border | #17191d / #777b7d | #f4fafb / #365c705c |
| --status-success / --status-success-bg | #b4bf99 / #92977a15 | #18542e / #18542e0d |
| --status-warning-bg | #d8895514 | #783e1c0d |
| --status-danger / --status-danger-bg | #f5a49b / #d0635518 | #962813 / #9628130d |

Primary buttons now use the existing hero navy #10334a with white text and teal hover. Secondary and ghost hover backgrounds use --accent-subtle in place of --border-hover and --border-subtle. Removed the old #contact copper button overrides. The skip link uses navy behind white text. The certificate backdrop changed from rgb(0 0 0 / 75%) to rgb(16 47 69 / 58%). Contact alert borders changed from rgba(16,185,129,0.3) and rgba(239,68,68,0.3) to --status-success and --status-danger.

## Checks

Tested the local production build in Chrome at widths 320, 390, 430, 959, 960 and 1366. Checked computed styles, opening, closing, Tab, focus outline, Escape, focus return, hover, current link, fragment position, resize across the breakpoint and horizontal overflow. Checked the footer, back-to-top, certificate viewer, form validation, eight project detail routes and 404. No unexpected browser errors. The build generated 21 pages. ESLint and the existing syntax, sitemap and isolated contact checks passed.

Calculated contrast against the solid header was 12.73:1 for the name and 10.29:1 for normal links. Active links measured 7.14:1 against their highlight. Responsive checks used browser viewports rather than physical phones.

The earlier cinematic transition work in this session touched `src/components/sky/world.js`, `atmosphere.js`, `flock.js` and `src/app/flight.css`. It was separate from this colour pass. No commit, push or deployment was made.
