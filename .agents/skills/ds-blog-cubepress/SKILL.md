---
name: ds-blog-cubepress
description: >-
  Use this skill ONLY when building or refactoring a personal blog, technical
  essay site, or engineering writing archive into the CubePress (https://cubk.cn/)
  Material Design 3 blog style: multi-seed M3 color tokens (azure default, plus
  violet, green, orange, red) with light/dark polarity, blurred gradient sticky
  topbar + mobile FAB drawer, bilingual sans/serif/mono typography, 720px/1100px
  reading layout, SVG flight-path TOC rail, and rich technical markdown prose.
  Do NOT use for SaaS dashboards, admin panels, e-commerce, or marketing sites.
---

# CubePress Blog — Blog-Only Design System

Build or refactor a **personal / technical blog** into the clean, engineering-focused Material Design 3 aesthetic of `https://cubk.cn/` (CubePress): adaptive `--mat-sys-*` tonal surfaces, 5 selectable color seeds (`azure` default, `violet`, `green`, `orange`, `red`), a frosted-fade sticky topbar that collapses into a mobile speed-dial FAB, and crisp technical markdown rendering.

## Strict Product Scope

- **Use ONLY for**: Personal blogs, technical essay sites, engineering notebooks, and long-form writing archives (Home index + Articles archive + Article reader with TOC).
- **Do NOT use for**: Dashboards, SaaS admin panels, multi-column portals, data tables/CRUD apps, or marketing landing pages.

## Core Design Principles

1. **Material Design 3 Tonal Surface System (`--mat-sys-*`)**:
   - All surfaces, text, borders, and accents derive from `[data-seed=<seed>][data-theme=light|dark]` CSS variables defined in [references/tokens.md](./references/tokens.md).
   - Default seed is `azure` (`#005cbb` light primary on `#faf9fd` surface; `#abc7ff` dark primary on `#121316` surface with `#2d3038` subtle hairlines).
   - Theme switching sets `data-theme="light" | "dark"` and `style="color-scheme: light | dark"` on `<html>` (persisted in `localStorage`).
2. **Bilingual Three-Tier Typography**:
   - **UI & CJK Prose**: `HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, sans-serif` (`15px`, `line-height: 1.7`).
   - **English Long-Form Prose (`.md-body:lang(en)`)**: `Literata Variable, Georgia, HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, serif`, while keeping `.md-code`, `.md-chart`, `.md-figure`, and `[data-md-widget]` in sans/mono.
   - **Code & Technical Inline (`--app-font-mono`)**: `JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, monospace` with `font-variant-ligatures: none`.
3. **Frosted-Fade Sticky Topbar + Mobile Speed-Dial FAB**:
   - Desktop (`> 599px`): `64px` sticky `.topbar` (`max-width: 1100px`) with a `backdrop-filter: blur(10px)` mask and `linear-gradient` fade extending `28px` below the bar; active nav links reveal an icon with a springy scale/rotate transition.
   - Mobile (`<= 599px`): `--app-header-h` drops to `0px`, topbar nav hides, and a bottom-right `.nav-fab` speed-dial menu with staggered `30ms` item transitions and backdrop scrim takes over.
4. **Restrained Reading Rhythm & Technical Markdown**:
   - Home page (`.home`): `720px` single column, bold primary-colored hero title (`36px`), and hairline-separated `.post-item` rows (title + `tabular-nums` date + 1-line clamped summary).
   - Articles archive (`.articles`): `760px` column with a 3-column grid (`104px minmax(0,1fr) auto`) for date, title/2-line summary/meta, and `120px` `3:2` thumbnail cover.
   - Article detail (`.detail-layout`): `1100px` outer container (`720px` `.detail` + `220px` sticky `.detail-sidebar`), or `720px` centered when no TOC is present; `.toc` uses an SVG dashed track + solid progress path + active node/plane indicator.
   - `.md-body`: `surface-container` code blocks (`8px` radius) with animated copy button, `12px`-radius GitHub-style alerts (`note`, `tip`, `important`, `warning`, `caution`) using `color-mix`, `1px` outlined tables, and optional View Transitions (`::view-transition-old/new(root)`).

## Workflow

### Step 1: Verify Product Fit & Audit Existing Styles

1. Confirm the target project is a blog or long-form technical writing site.
2. Inspect global stylesheets (`index.css`, `styles.css`, or Tailwind config) and layout components (`Header`/`Shell`, `Home`, `Articles`, `ArticleDetail`, `Markdown`, `TOC`).

### Step 2: Install the M3 Seed Tokens & Typography Layer

Using exact values from [references/tokens.md](./references/tokens.md):
1. Add `[data-seed=azure][data-theme=light]` and `[data-seed=azure][data-theme=dark]` (plus optional `violet`, `green`, `orange`, `red` seeds) along with `:root` `--app-font-mono` and `--app-header-h`.
2. Set `body` surface, `on-surface`, and `sans-serif` stack, plus `.md-body:lang(en)` serif override and `html { scroll-padding-top: calc(var(--app-header-h) + 16px) }`.
3. Add View Transition keyframes and `@media (prefers-reduced-motion: reduce)` guards.

### Step 3: Apply CubePress Layout & Markdown Patterns

Using recipes from [references/blog-patterns.md](./references/blog-patterns.md):
1. **Shell, Topbar & Mobile FAB**: Implement `.shell`, `.topbar` frosted fade, `.topbar__link--active` icon reveal, and `<= 599px` `.nav-fab` drawer.
2. **Home & Articles Index**: Implement `.home` / `.hero` / `.post-item` on Home, and `.articles` / `.post` 3-column grid on the archive page.
3. **Article Reader & TOC**: Implement `.detail-layout`, `.detail__header`, `.detail__cover`, `.detail-sidebar` + `.toc` (collapsing to `.detail__toc-inline` at `<= 960px`).
4. **Markdown Prose (`.md-body`)**: Style headings, inline code, `kbd`, blockquotes, tables, `.md-code` header + copy button, `.markdown-alert-*`, and footnotes.

### Step 4: Dark-Mode, Seed & Responsive Verification

1. Toggle `data-theme="dark"` and test `data-seed` switching; verify surface contrast, `.topbar` dark fade (`color-mix(... 50%, #000)`), `.markdown-alert-*` dark palettes, and `--shiki-dark` code highlighting.
2. Verify responsive breakpoints at `960px` (sidebar TOC collapses to inline TOC) and `599px` (topbar nav switches to `.nav-fab`, 3-column post grid stacks cleanly) with zero horizontal overflow.
3. Run the project's typecheck and build command to confirm zero regressions.
