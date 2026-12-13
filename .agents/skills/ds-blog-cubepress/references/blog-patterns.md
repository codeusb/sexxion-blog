# CubePress M3 Blog — Layout & Component Patterns

Reusable CSS recipes for all blog surfaces in the CubePress (`https://cubk.cn/`) style.

---

## 1. Shell, Frosted-Fade Topbar & Mobile FAB

### 1.1 Shell & Sticky Topbar

```css
.shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.shell__content {
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: clip;
  background: var(--mat-sys-surface);
  color: var(--mat-sys-on-surface);
}

.topbar {
  --topbar-fade: color-mix(in srgb, var(--mat-sys-surface) 92%, #000);
  position: sticky;
  top: 0;
  z-index: 5;
  box-sizing: border-box;
  height: var(--app-header-h);
  view-transition-name: topbar;
}

html[data-theme="dark"] .topbar {
  --topbar-fade: color-mix(in srgb, var(--mat-sys-surface) 50%, #000);
}

.topbar::before,
.topbar::after {
  content: "";
  position: absolute;
  inset: 0 0 -28px;
  z-index: -1;
  pointer-events: none;
}

.topbar::before {
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  -webkit-mask-image: linear-gradient(to bottom, #000 50%, transparent);
  mask-image: linear-gradient(to bottom, #000 50%, transparent);
}

.topbar::after {
  background: linear-gradient(
    to bottom,
    var(--topbar-fade) 45%,
    color-mix(in srgb, var(--topbar-fade) 75%, transparent) 62%,
    color-mix(in srgb, var(--topbar-fade) 35%, transparent) 80%,
    transparent
  );
}

.topbar__inner {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 1100px;
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
}

.topbar__nav {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  margin: 0 auto 0 -10px;
  padding: 4px 2px;
  overflow-x: auto;
  scrollbar-width: none;
}

.topbar__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-right: -6px;
}

.topbar__link,
.topbar__icon {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: 34px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: color-mix(in srgb, var(--mat-sys-on-surface) 62%, transparent);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s;
}

.topbar__link:hover,
.topbar__icon:hover {
  color: var(--mat-sys-on-surface);
}

.topbar__link:focus-visible,
.topbar__icon:focus-visible {
  outline: 2px solid var(--mat-sys-primary);
  outline-offset: -2px;
}

.topbar__link {
  padding: 0 10px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: color 0.3s cubic-bezier(0.2, 0, 0, 1);
}

.topbar__link--active {
  color: var(--mat-sys-on-surface);
}

.topbar__link-icon {
  display: inline-flex;
  justify-content: center;
  width: 0;
  height: 18px;
  margin-right: 0;
  font-size: 18px;
  line-height: 18px;
  opacity: 0;
  transform: scale(0.4) rotate(-30deg);
  transition: width 0.35s cubic-bezier(0.2, 0, 0, 1),
    margin-right 0.35s cubic-bezier(0.2, 0, 0, 1), opacity 0.2s linear,
    transform 0.35s cubic-bezier(0.2, 0, 0, 1);
}

.topbar__link--active .topbar__link-icon {
  width: 18px;
  margin-right: 5px;
  opacity: 1;
  transform: none;
  transition: width 0.35s cubic-bezier(0.2, 0, 0, 1),
    margin-right 0.35s cubic-bezier(0.2, 0, 0, 1),
    opacity 0.25s linear 0.05s,
    transform 0.45s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.topbar__icon {
  width: 34px;
  padding: 0;
}

@media (max-width: 599px) {
  .topbar {
    position: relative;
    height: 56px;
    view-transition-name: none;
  }
  .topbar__inner {
    padding: 0 12px 0 16px;
  }
  .topbar__nav {
    display: none;
  }
  .topbar__actions {
    margin-left: auto;
  }
  .shell__content {
    padding-bottom: 88px;
  }
}
```

### 1.2 Mobile Speed-Dial FAB (`<= 599px`)

```css
.nav-fab__scrim {
  position: fixed;
  inset: 0;
  z-index: 19;
  background: color-mix(in srgb, var(--mat-sys-scrim) 32%, transparent);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s cubic-bezier(0.2, 0, 0, 1), visibility 0s linear 0.2s;
}

.nav-fab__scrim--open {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.2s cubic-bezier(0.2, 0, 0, 1), visibility 0s;
}

.nav-fab {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  pointer-events: none;
}

.nav-fab__item,
.nav-fab__toggle {
  pointer-events: auto;
}

.nav-fab__menu {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  visibility: hidden;
  transition: visibility 0s linear 0.2s;
}

.nav-fab--open .nav-fab__menu {
  visibility: visible;
  transition: visibility 0s;
}

.nav-fab__item {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 48px;
  padding: 0 20px 0 16px;
  border: none;
  border-radius: 24px;
  background: var(--mat-sys-primary-container);
  color: var(--mat-sys-on-primary-container);
  box-shadow: var(--mat-sys-level2);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  opacity: 0;
  transform: translateY(8px) scale(0.92);
  transform-origin: right center;
  transition: opacity 0.12s cubic-bezier(0.2, 0, 0, 1),
    transform 0.12s cubic-bezier(0.2, 0, 0, 1), background-color 0.15s;
}

.nav-fab--open .nav-fab__item {
  opacity: 1;
  transform: none;
  transition: opacity 0.2s cubic-bezier(0.2, 0, 0, 1) calc(var(--i, 0) * 30ms),
    transform 0.2s cubic-bezier(0.2, 0, 0, 1) calc(var(--i, 0) * 30ms),
    background-color 0.15s;
}

.nav-fab__item--active {
  background: var(--mat-sys-primary);
  color: var(--mat-sys-on-primary);
}
```

---

## 2. Home Page & Articles Archive

### 2.1 Home Hero & Recent List

```css
.home {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 24px;
}

.hero {
  padding: 40px 0 32px;
}

.hero__title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 8px;
  color: var(--mat-sys-primary);
}

.hero__subtitle {
  font-size: 16px;
  margin: 0;
  color: var(--mat-sys-on-surface-variant);
}

.recent {
  margin-top: 48px;
}

.recent__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.recent__header h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: var(--mat-sys-on-surface);
}

.post-item {
  display: block;
  padding: 16px 0;
  color: var(--mat-sys-on-surface);
  text-decoration: none;
}

.post-item + .post-item {
  border-top: 1px solid var(--mat-sys-outline-variant);
}

.post-item:hover .post-item__title {
  color: var(--mat-sys-primary);
}

.post-item:focus-visible {
  outline: 2px solid var(--mat-sys-primary);
  outline-offset: 4px;
  border-radius: 4px;
}

.post-item__content {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.post-item__title {
  font-weight: 600;
  font-size: 16px;
  line-height: 1.5;
  transition: color 0.15s;
}

.post-item__date {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--mat-sys-on-surface-variant);
  font-variant-numeric: tabular-nums;
}

.post-item__summary {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--mat-sys-on-surface-variant);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 599px) {
  .home {
    padding: 24px 16px;
  }
  .hero {
    padding: 24px 0 20px;
  }
  .hero__title {
    font-size: 28px;
  }
  .recent {
    margin-top: 32px;
  }
  .post-item__content {
    flex-direction: column;
    gap: 4px;
  }
}
```

### 2.2 Articles Archive (3-Column Grid with `3:2` Thumbnail)

```css
.articles {
  max-width: 760px;
  margin: 0 auto;
  padding: 32px 24px 48px;
}

.articles__title {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 0 0 12px;
  font-size: 28px;
  font-weight: 600;
  color: var(--mat-sys-on-surface);
}

.articles__count {
  font-size: 14px;
  font-weight: 400;
  color: var(--mat-sys-on-surface-variant);
}

.post {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr) auto;
  column-gap: 24px;
  padding: 22px 0;
  color: var(--mat-sys-on-surface);
  text-decoration: none;
}

.post + .post {
  border-top: 1px solid var(--mat-sys-outline-variant);
}

.post__date {
  grid-column: 1;
  grid-row: 1;
  font-size: 14px;
  line-height: 28px;
  color: var(--mat-sys-on-surface-variant);
  font-variant-numeric: tabular-nums;
}

.post__body {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}

.post__title {
  margin: 0;
  font-size: 18px;
  line-height: 28px;
  font-weight: 600;
  transition: color 0.15s;
}

.post:hover .post__title {
  color: var(--mat-sys-primary);
}

.post__summary {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--mat-sys-on-surface-variant);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 10px;
  font-size: 13px;
  color: var(--mat-sys-on-surface-variant);
  font-variant-numeric: tabular-nums;
}

.post__tag {
  color: var(--mat-sys-primary);
}

.post__cover {
  grid-column: 3;
  grid-row: 1 / span 2;
  align-self: start;
  width: 120px;
  aspect-ratio: 3 / 2;
  border-radius: 8px;
  object-fit: cover;
}

@media (max-width: 599px) {
  .articles {
    padding: 24px 16px 40px;
  }
  .post {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 16px;
    padding: 18px 0;
  }
  .post__date {
    font-size: 13px;
    line-height: 20px;
    margin-bottom: 4px;
  }
  .post__body {
    grid-column: 1;
    grid-row: 2;
  }
  .post__cover {
    grid-column: 2;
    width: 88px;
  }
}
```

---

## 3. Article Detail & SVG Rail TOC

```css
.detail-layout {
  display: flex;
  gap: 0;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.detail-layout--no-toc {
  max-width: 720px;
  justify-content: center;
}

.detail {
  flex: 1 1 auto;
  min-width: 0;
  max-width: 720px;
  padding: 32px 0 64px;
}

.detail__cover {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 24px;
}

.detail__header {
  margin-bottom: 32px;
}

.detail__title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.25;
  margin: 0 0 12px;
  color: var(--mat-sys-on-surface);
}

.detail__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.detail__date,
.detail__views {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--mat-sys-on-surface-variant);
  font-size: 14px;
}

.detail__toc-inline {
  display: none;
  margin-bottom: 24px;
}

.detail-sidebar {
  flex: 0 0 220px;
  padding-top: 32px;
  margin-left: 32px;
}

.toc {
  --toc-rail: color-mix(in srgb, var(--mat-sys-on-surface) 45%, var(--mat-sys-surface));
  position: sticky;
  top: calc(var(--app-header-h, 0px) + 24px);
  max-height: calc(100vh - var(--app-header-h, 0px) - 48px);
  overflow-y: auto;
  padding: 0 0 16px 6px;
  font-size: 14px;
}

.toc__title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  font-weight: 500;
  color: color-mix(in srgb, var(--mat-sys-on-surface) 70%, transparent);
}

.toc__list {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

.toc__track {
  fill: none;
  stroke: color-mix(in srgb, var(--mat-sys-on-surface) 25%, transparent);
  stroke-width: 1.25;
  stroke-dasharray: 2 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.toc__progress {
  fill: none;
  stroke: var(--toc-rail);
  stroke-width: 1.25;
  stroke-linejoin: round;
}

.toc__node {
  fill: transparent;
  stroke: color-mix(in srgb, var(--mat-sys-on-surface) 30%, transparent);
  stroke-width: 1.25;
  transition: fill 0.2s, stroke 0.2s;
}

.toc__node--covered {
  fill: var(--toc-rail);
  stroke: var(--toc-rail);
}

.toc__link {
  display: block;
  padding: 6px 8px 6px 0;
  border-radius: 6px;
  line-height: 20px;
  color: color-mix(in srgb, var(--mat-sys-on-surface) 50%, transparent);
  text-decoration: none;
  transition: color 0.2s;
}

.toc__link:hover {
  color: color-mix(in srgb, var(--mat-sys-on-surface) 80%, transparent);
}

.toc__link--active {
  color: var(--mat-sys-on-surface);
  font-weight: 500;
}

@media (max-width: 960px) {
  .detail-sidebar {
    display: none;
  }
  .detail__toc-inline {
    display: block;
  }
  .detail-layout {
    padding: 0 16px;
  }
}

@media (max-width: 599px) {
  .detail-layout {
    padding: 0 12px;
  }
  .detail {
    padding: 24px 0 48px;
  }
  .detail__title {
    font-size: 24px;
  }
  .detail__cover {
    max-height: 200px;
    border-radius: 8px;
  }
}
```

---

## 4. Technical Markdown Prose (`.md-body`)

```css
.md-body {
  color: var(--mat-sys-on-surface);
  line-height: 1.7;
  font-size: 15px;
  word-wrap: break-word;
}

.md-body > *:first-child { margin-top: 0; }
.md-body > *:last-child { margin-bottom: 0; }

.md-body h1,
.md-body h2,
.md-body h3,
.md-body h4,
.md-body h5,
.md-body h6 {
  margin: 24px 0 16px;
  font-weight: 600;
  line-height: 1.25;
}

.md-body h1 {
  font-size: 2em;
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--mat-sys-outline-variant);
}

.md-body h2 {
  font-size: 1.5em;
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--mat-sys-outline-variant);
}

.md-body h3 { font-size: 1.25em; }
.md-body a { color: var(--mat-sys-primary); text-decoration: none; }
.md-body a:hover { text-decoration: underline; }

.md-body :not(pre) > code {
  padding: 0.18em 0.42em;
  font-size: 87%;
  background: color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent);
  border-radius: 6px;
  font-family: var(--app-font-mono);
}

.md-body kbd {
  display: inline-block;
  padding: 2px 6px;
  margin: 0 2px;
  font-family: var(--app-font-mono);
  font-size: 85%;
  line-height: 1;
  color: var(--mat-sys-on-surface);
  background: var(--mat-sys-surface-container-high);
  border: 1px solid var(--mat-sys-outline-variant);
  border-bottom-width: 2px;
  border-radius: 4px;
}

.md-body blockquote {
  padding: 4px 16px;
  margin: 0 0 16px;
  color: color-mix(in srgb, var(--mat-sys-on-surface-variant) 75%, transparent);
  border-left: 3px solid color-mix(in srgb, var(--mat-sys-outline) 50%, transparent);
}

.md-body table {
  border-collapse: separate;
  border-spacing: 0;
  width: max-content;
  max-width: 100%;
  margin: 0 0 16px;
  border: 1px solid var(--mat-sys-outline-variant);
  border-radius: 8px;
  overflow: hidden;
  display: block;
  overflow-x: auto;
}

.md-body table th,
.md-body table td {
  padding: 8px 14px;
  border-right: 1px solid var(--mat-sys-outline-variant);
  border-bottom: 1px solid var(--mat-sys-outline-variant);
}

.md-body table th {
  font-weight: 600;
  background: color-mix(in srgb, var(--mat-sys-on-surface) 6%, transparent);
  text-align: left;
}

.md-body table tr:nth-child(2n) td {
  background: color-mix(in srgb, var(--mat-sys-on-surface) 3%, transparent);
}

/* Code Blocks (M3 Surface Container) */
.md-body .md-code {
  position: relative;
  margin: 0 0 16px;
  border-radius: 8px;
  background: var(--mat-sys-surface-container);
  border: 1px solid var(--mat-sys-outline-variant);
  overflow: hidden;
}

.md-body .md-code__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 6px 4px 14px;
  min-height: 34px;
  background: var(--mat-sys-surface-container-high);
  border-bottom: 1px solid var(--mat-sys-outline-variant);
}

.md-body .md-code__lang {
  font-family: var(--app-font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.3px;
  text-transform: lowercase;
  color: var(--mat-sys-on-surface-variant);
}

.md-body .md-code pre {
  margin: 0;
  padding: 14px 16px;
  overflow: auto;
  line-height: 1.55;
  background: transparent !important;
  font-family: var(--app-font-mono);
  font-size: 13.5px;
}

/* GitHub-Style Alerts */
.md-body .markdown-alert {
  padding: 12px 16px;
  margin: 0 0 16px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--md-alert-bg) 60%, transparent);
  color: var(--md-alert-on);
}

.md-body .markdown-alert-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 6px;
  color: var(--md-alert-on);
}

.md-body .markdown-alert-note { --md-alert-bg: #91c3ff; --md-alert-on: #00308e; }
.md-body .markdown-alert-tip { --md-alert-bg: #6edd83; --md-alert-on: #003e00; }
.md-body .markdown-alert-important { --md-alert-bg: #fd97ff; --md-alert-on: #4800a0; }
.md-body .markdown-alert-warning { --md-alert-bg: #fdbc15; --md-alert-on: #522700; }
.md-body .markdown-alert-caution { --md-alert-bg: #ff8f75; --md-alert-on: #7f0000; }

html[data-theme="dark"] .md-body .markdown-alert-note { --md-alert-bg: #0046a9; --md-alert-on: #b1dfff; }
html[data-theme="dark"] .md-body .markdown-alert-tip { --md-alert-bg: #005605; --md-alert-on: #8bfa9e; }
html[data-theme="dark"] .md-body .markdown-alert-important { --md-alert-bg: #6700bc; --md-alert-on: #ffb4ff; }
html[data-theme="dark"] .md-body .markdown-alert-warning { --md-alert-bg: #693e00; --md-alert-on: #ffd73c; }
html[data-theme="dark"] .md-body .markdown-alert-caution { --md-alert-bg: #9e0000; --md-alert-on: #ffac8f; }
```
