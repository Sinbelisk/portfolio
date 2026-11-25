# AGENTS.md

Guide for agents working in this repository.

## Description

Single-page personal portfolio (SPA) built with **React 19 + TypeScript + Vite**.

**Golden rule: do not add dependencies.** Use only what the scaffold already
provides (React, Vite, TypeScript, ESLint). Do not install UI, animation, state
or CSS libraries unless stated otherwise.

**Single exception: icons.** `react-icons` is allowed for the brand logos used
by the site (skills, repository link in the footer, etc.). Icon components are
imported as named exports (tree-shaking) and centralized in
`src/Data/iconsMap.ts`, a flat `normalized name → icon` registry. Names are
plain `string`s; the icon is resolved on the fly with `getIcon(name)` from
`Data/api.ts` and, if there is no entry, falls back to a generic icon. To add an
icon, register its normalized name in `iconsMap.ts`. Do not import icons from
the library outside that map, and do not consume `iconsMap.ts` directly from
components.

## Commands

```bash
pnpm install
pnpm dev      # development server
pnpm build    # type-check (tsc -b) + production build (vite build)
pnpm lint     # ESLint
pnpm preview  # serves the build
```

Before considering a change finished, run `pnpm lint` and `pnpm build` (they
must pass without errors).

## Structure

```shell
src/
├── main.tsx          # entry point; resolves the theme before the first render
├── App.tsx           # layout and theme state
├── hooks/            # reusable hooks (useActiveSection)
├── Components/
│   ├── layout/       # page structure (Header, ThemeToggle, BackToTop)
│   ├── sections/     # body sections (Introduction, About, Skills, ...)
│   └── ui/           # reusable pieces (Section, TagList, ProjectCard, ...)
├── Data/
│   ├── api.ts        # exposes data queries and operations
│   ├── records.ts    # data consumed by the api
│   ├── iconsMap.ts   # flat registry of site icons
│   └── types.ts      # type interfaces
└── Styles/
    ├── global.css    # global variables, light/dark theme and reset
    ├── App.module.css
    └── Components/   # 1:1 mirror of Components/ (CSS Modules)
        ├── layout/
        ├── sections/
        └── ui/
```

- The root of `src/` keeps `App.tsx`, `main.tsx` and `hooks/`.
- `Components/` is organized into `layout/`, `sections/` and `ui/` to avoid
  piling up files. If you add a new subgroup, create the corresponding mirror
  directory in `Styles/Components/`.
- `hooks/` holds reusable hooks; e.g. `useActiveSection`, which highlights the
  active nav link.

## Code conventions

- **Code in English, UI in Spanish.** File names, identifiers, variables, types
  and file types in English. User-visible text (labels, buttons, messages) in
  Spanish with _lorem ipsum_ content.
- **Comments**: brief and in English. Only when they add value.
- **Props and types**: declare **TS interfaces** for each component's props
  (`interface XxxProps`) and for data models. Avoid `type` for objects; reserve
  it for unions (e.g. `Theme`).
- **Exports**: components use `export default`. The `Data/api.ts` layer uses
  named exports.
- **Avoid overusing `div`.** Use semantic HTML: `header`, `nav`, `main`,
  `section`, `article`, `ul`/`ol`/`li`, `time`, `address`, etc.

### TypeScript (active restrictions)

`tsconfig.app.json` enables options that shape how you write code:

- `verbatimModuleSyntax` → import types with `import type { ... } from '...'`.
- `erasableSyntaxOnly` → do **not** use `enum` or `namespace`; use literal
  unions or interfaces.
- `noUnusedLocals` / `noUnusedParameters` → no unused variables or parameters.
- `noFallthroughCasesInSwitch`.

## Data layer (`Data/`)

The flow is unidirectional: components **only** read through `Data/api.ts`.

- `types.ts`: model interfaces (`Profile`, `Project`, `SkillGroup`,
  `ExperienceItem`, `NavLink`, `SocialLink`, `Theme`).
- `records.ts`: static sample content (_lorem ipsum_).
- `iconsMap.ts`: flat icon registry (`normalized name → icon`). It is the only
  place that imports `react-icons`.
- `api.ts`: synchronous query functions (`getProfile`, `getProjects`,
  `getIcon`, …) that expose the records.

To change the template's content, edit `records.ts`. Do not access `records.ts`
or `iconsMap.ts` directly from components: use the api.

## Styles (`Styles/`)

- One **CSS Module** per component, in the mirror path inside
  `Styles/Components/`. It is imported with
  `import styles from '../../Styles/...'`.
- Use **modern CSS**:
  - Global CSS variables (`--bg`, `--text`, `--accent-*`, `--radius`, …) defined
    in `Styles/global.css`.
  - `color-mix(in oklab, ...)` for accent-derived tints and borders.
  - `clamp()` for fluid typography and spacing.
  - Nesting (`&`) inside rules when it improves clarity.
- Classes in **BEM** and kebab-case (`block`, `block__element`,
  `block--modifier`) inside **CSS Modules**. Because names contain hyphens,
  **always** access them with bracket notation: `styles['project-card__title']`
  (never `styles.project-card__title`, which TypeScript reads as a subtraction).

### BEM convention

- **Block**: the component root, in kebab-case (`header`, `project-card`). It
  holds its base styles.
- **Element**: `block__element` (`project-card__title`). Do not chain elements
  (`block__a__b`); if you need more depth, create another block or an element of
  the root block.
- **Modifier**: `block--modifier` (`section--about`, `back-to-top--visible`). Do
  not use `data-*` attributes as a substitute for modifiers. Styling semantic
  states with pseudo-classes or ARIA attributes (`:hover`, `:focus-visible`,
  `[aria-current]`) is allowed.
- Every DOM element with its own styles needs its **own class**. Do not style
  children with tag selectors (`.card a`, `.card p`): use `.card__link`,
  `.card__paragraph`.
- Do not repeat the block name in the element: `tag-list__item`, not
  `tag-list__tag`.
- To apply styles from a context to a reusable block, **mix** classes:
  `styles['availability-badge']` + `styles['introduction__availability']`.

- **Mobile-first responsive**: base styles are the mobile ones; large-screen
  variants are added with `@media (min-width: ...)`. Do not use `max-width`
  except in justified cases. Current breakpoints: `600px` (availability badge
  order), `640px` (About) and `760px` (Header and `--header-offset`). Thresholds
  are written with `.02px` to preserve parity when inverting a previous
  `max-width`.

- **Accent per section**: every block uses `<Section accent="...">`, which adds
  the `section--<accent>` modifier class and sets `--accent`. The section's
  styles inherit that accent; cards and tags consume it via `var(--accent)`.
  When adding a new section, extend the `SectionAccent` union in `Section.tsx`,
  register its modifier in `Styles/Components/ui/Section.module.css` and define
  the color in `global.css` (light and dark).
- A component's styles go **exclusively** in its CSS Module; do not put
  component styles in `global.css` (only variables, reset and theme).

## Light/dark theme

- `main.tsx` sets `document.documentElement.dataset.theme` before the first
  render (`localStorage` → fallback to `prefers-color-scheme`).
- `App.tsx` holds the state and persists it; `Header`/`ThemeToggle` expose it.
- The theme is defined in `Styles/global.css` with `:root` (light) and
  `:root[data-theme='dark']` (dark). Add new variables to **both** blocks.

## Accessibility and UX (Nielsen heuristics)

The project applies the 10 heuristics. Keep these guarantees:

1. **System status**: active nav link via `aria-current="location"` (scroll-spy
   in the `hooks/useActiveSection.ts` hook); hover/focus feedback.
2. **Match the real world**: Spanish labels and plain language.
3. **User control and freedom**: "Ir al contenido" skip link and "volver
   arriba" button.
4. **Consistency**: reuse `Section`, `TagList`, buttons and style tokens.
5. **Error prevention**: external links with `target="_blank"` +
   `rel="noreferrer"`; the repo link is optional (`repoUrl?`).
6. **Recognition**: navigation always visible (on mobile, scrollable; never
   hidden with `display: none`).
7. **Flexibility and efficiency**: global `:focus-visible`, keyboard navigation,
   `scroll-padding-top` for the header offset.
8. **Minimalist design**: clear visual hierarchy and consistent spacing.
9. **Help users recognize errors**: `mailto:` and links with explicit text.
10. **Help and documentation**: `aria-label`/`title` on controls and this
    README/AGENTS.

Also add `aria-label` to interactive elements without visible text and respect
`prefers-reduced-motion` (already covered in `global.css`).

## When creating a new component

1. Create `src/Components/<group>/Name.tsx` with `interface NameProps`.
2. Create `src/Styles/Components/<group>/Name.module.css`.
3. Name the block in kebab-case and its elements `block__element`; access them
   with `styles['...']`. Add `block--modifier` modifiers when there are variants.
4. Use semantic HTML and avoid `div` if a more suitable tag exists.
5. Write mobile styles first and extend with `@media (min-width: ...)`.
6. If it consumes data, do it through `Data/api.ts` (not `records.ts` directly).
7. Register the accent in `Section` + `global.css` if it is a new section.
8. Run `pnpm lint` and `pnpm build`.
