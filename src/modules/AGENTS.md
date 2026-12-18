# React Islands

## Purpose

Client-rendered React islands grouped by feature area. Each module owns the
interactive UI for one site page or section.

## Ownership

All files under `src/modules/**`. Per-module `components/` subfolders hold
their own islands.

## Local Contracts

- React 19, TypeScript ~6, Tailwind CSS v4. Hydrate via `client:*`
  directives in the parent `.astro` page; never SSR interactive state.
- Common dependencies: `framer-motion`, `lucide-react`, `clsx` +
  `tailwind-merge`, `class-variance-authority`. `fullcalendar/*` is loaded by
  the events module only. `@react-three/fiber` / `drei` / `postprocessing` is
  loaded by `home/components/three` only; keep it out of other modules' bundles.
- Cross-module imports are allowed but prefer the shared layer in
  `src/components/` and `src/lib/`. When a module's hook/util becomes shared,
  graduate it to `src/lib/`.

## Work Guidance

### Module map

- `home/` — landing page islands: hero, stats, projects grid, integrations,
  blog posts (NukeBlog RSS, fetched client-side on view; renders skeletons
  while loading and hides entirely when the feed is unreachable),
  testimonials carousel, mission strip, CTA. Keep the existing YAML
  descriptions when changing the visual design.
  - Pause testimonial rotation during hover or keyboard focus. Respect
    reduced motion by disabling autoplay.
  - `components/three/ReactorCanvas` stages the automatic tokamak opening,
    PWR at Mission and W7-X at Integrations. Scrolling reveals each figure.
    Keep the sequence free of manual model selection. Use the site accent
    for materials, lights, plasma and poster tint in both themes. Keep the
    W7-X windings, poster and background glow subdued in both themes.
    Keep the plasma bright with its own full-strength accent.
  - `AmbientCanvas` loads the blog and testimonial backgrounds. The WebGL
    wrappers suspend offscreen rendering and delay unmount. Reduced motion
    or missing WebGL 2 uses stills or gradients. Reactor posters also cover
    loading and errors.
  - `MotionCanvas` draws the Constellation globe and closing plasma horizon
    with Canvas 2D. Preserve the translucent dotted globe and thin orbits
    in both themes. Only the endpoints glow. The traveling signal is a
    tapered streak without a shadow. Use the first sponsor with a
    `connection` for the endpoint labels. Both scenes follow the accent,
    pause offscreen and draw a still frame for reduced motion. Keep the
    globe and horizon free of visible playback controls.
  - Check the opening, reactor pause controls, scrolling and accent changes
    on desktop and mobile. The hero and tokamak debug routes support orbit inspection.
- `projects/` — per-project submodules render the marketing page for each
  flagship product:
  - `nuke-lab/components/NukelabPage.tsx`
  - `nuke-ide/components/NukeidePage.tsx`
  - `nuke-analytics/components/NukeAnalyticsPage.tsx`
  - `nrms/components/NrmsPage.tsx`
  - Reveal the product screenshot once with a theme-accent sweep.
  - Show gallery controls on keyboard focus and hover. Stop autoplay on
    focus or manual navigation. Disable autoplay and tilt for reduced motion.
  - `components/` holds shared project UI (`ProjectsFilterGrid`,
    `IntegrationsFilter`, and the `shared/` product introductions, feature
    lists and stats). Counters start at zero and respect reduced motion
    after hydration. Keep project and integration searches independent.
- `about/` provides the YAML and SVG assembly schematic. The plates separate
  before the part labels appear. The Astro page
  adds the latest changelog entry to the story.
- `roadmap/` groups entries by status and filters without changing their order.
- `changelog/` shows dated releases with visible breaking changes.
- `people/` lists searchable profiles by category and opens the full profile
  in a modal. Hide groups that have no matching members.
- `events/` — `types.ts` expands recurring events. FullCalendar uses CSS
  chevrons under the site's font policy. Keep native title tooltips off
  calendar controls, preserve accessible button names and retain the custom
  event and date tooltips.
- `support/` compares annual tiers and offers one-time donation choices.
  Style the custom amount like the presets, with a full-width label and
  a visible focus ring. Keep native radio keyboard navigation.
  Link directly to `#sponsorship-tiers`. Prefill the contact modal with
  the selected amount or tier and make clear that no payment is collected.
- `contact/` — contact form + modal. Uses Cloudflare Turnstile and submits to
  `{PUBLIC_API_URL}/contact`.
- `sponsors/` — sponsor row rendering.
- `acknowledgment/` — acknowledgment list.
- `manual/` renders policy content and a single heading index that collapses
  on small screens and tracks the current section.
- `survey/` — YAML-driven survey forms. See
  `src/modules/survey/AGENTS.md`.
- `newsletter/` — newsletter subscriber admin dashboard. See
  `src/modules/newsletter/AGENTS.md`.
- `debug/` — debug-only islands for local development; source pages live under
  `src/debug-pages/` until `scripts/debug-pages.js --enable` copies them into
  `src/pages/debug/`. Never ship debug code to production.

### Adding a module

1. Create `src/modules/<feature>/` with `components/` and any `data/`, `lib/`,
   `hooks/`, `types/` subdirs as needed.
2. Render the island from the matching `src/pages/<feature>.astro` page using
   a `client:*` directive.
3. If the module reads the `projects`/`people`/etc. collections, do it via
   `getCollection` in the `.astro` page and pass props to the island.
4. Update the module list above.

### State and data fetching

- Islands own their interactive state. Pass static config in as props from the
  `.astro` page; push fetch-live-data into hooks in `src/lib/`.
- Reusable hooks live in `src/lib/`; see `src/lib/AGENTS.md`.
- The GitHub stats overlay hydrates its numbers client-side from
  `src/data/github-stats.json`.

### Styling

- Tailwind utility classes only. Avoid arbitrary values; extend theme tokens in
  `src/styles/global.css` when a value repeats.
- `clsx`/`tailwind-merge` for conditional className composition;
  `class-variance-authority` for variants on `src/components/ui/*`.
- Dark mode is class-based (`dark:` variants driven by `ThemeToggle`); do not
  gate layout on `prefers-color-scheme`.

### Common pitfalls

- **Stat counters render `0` pre-hydration.** See root NAD "React islands
  pre-hydrate to placeholders."
- **FullCalendar and three.js are heavy.** Lazy-load via `lazy/` wrappers in
  `src/components/shared/lazy/`; adding direct imports bloats the home bundle.
- **Per-project pages each have a `<feature>Page.tsx`.** Do not fold all
  projects into one shared component — each owns distinct marketing content.

## Verification

See the root NAD "Before committing" for the canonical checks:

```bash
npm run lint
npm run build
```

## Child NAD Index

- `src/modules/survey/AGENTS.md` — YAML-driven surveys and admin dashboard.
- `src/modules/newsletter/AGENTS.md` — newsletter subscriber admin dashboard.
