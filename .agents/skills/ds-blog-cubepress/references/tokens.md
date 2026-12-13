# CubePress M3 Blog — Design Tokens & Seeds

Complete Material Design 3 (`--mat-sys-*`) color tokens, typography stacks, elevation levels, corner radii, and View Transitions extracted from `https://cubk.cn/`.

---

## 1. App-Level Custom Properties & Typography

```css
:root {
  --app-font-mono: JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas,
    HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, monospace;
  --app-header-h: 64px;
}

@media (max-width: 599px) {
  :root {
    --app-header-h: 0px;
  }
}

html {
  scroll-padding-top: calc(var(--app-header-h) + 16px);
}

body {
  margin: 0;
  background: var(--mat-sys-surface);
  color: var(--mat-sys-on-surface);
  font-family: HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, sans-serif;
}

code,
kbd,
pre,
samp {
  font-family: var(--app-font-mono);
  font-variant-ligatures: none;
}

/* English long-form prose uses Literata serif while keeping widgets/code in sans/mono */
.md-body:lang(en) {
  font-family: Literata Variable, Georgia, HarmonyOS Sans SC, PingFang SC,
    Microsoft YaHei, serif;
}

.md-body:lang(en) .md-code,
.md-body:lang(en) .md-chart,
.md-body:lang(en) .md-figure,
.md-body:lang(en) [data-md-widget] {
  font-family: HarmonyOS Sans SC, PingFang SC, Microsoft YaHei, sans-serif;
}
```

---

## 2. Default Seed: `azure` (Light & Dark)

Apply `data-seed="azure"` and `data-theme="light" | "dark"` (plus `style="color-scheme: light | dark"`) on `<html>`.

### 2.1 `[data-seed="azure"][data-theme="light"]`

```css
[data-seed="azure"][data-theme="light"] {
  --mat-sys-background: #faf9fd;
  --mat-sys-surface: #faf9fd;
  --mat-sys-surface-bright: #faf9fd;
  --mat-sys-surface-dim: #dbd9dd;
  --mat-sys-surface-container-lowest: #ffffff;
  --mat-sys-surface-container-low: #f4f3f6;
  --mat-sys-surface-container: #efedf0;
  --mat-sys-surface-container-high: #e9e7eb;
  --mat-sys-surface-container-highest: #e3e2e6;
  --mat-sys-surface-variant: #e0e2ec;
  --mat-sys-surface-tint: #005cbb;

  --mat-sys-on-background: #1a1b1f;
  --mat-sys-on-surface: #1a1b1f;
  --mat-sys-on-surface-variant: #44474e;
  --mat-sys-inverse-surface: #2f3033;
  --mat-sys-inverse-on-surface: #f2f0f4;

  --mat-sys-primary: #005cbb;
  --mat-sys-on-primary: #ffffff;
  --mat-sys-primary-container: #d7e3ff;
  --mat-sys-on-primary-container: #00458f;
  --mat-sys-inverse-primary: #abc7ff;

  --mat-sys-secondary: #565e71;
  --mat-sys-on-secondary: #ffffff;
  --mat-sys-secondary-container: #dae2f9;
  --mat-sys-on-secondary-container: #3e4759;

  --mat-sys-tertiary: #005cbb;
  --mat-sys-on-tertiary: #ffffff;
  --mat-sys-tertiary-container: #d7e3ff;
  --mat-sys-on-tertiary-container: #00458f;

  --mat-sys-error: #ba1a1a;
  --mat-sys-on-error: #ffffff;
  --mat-sys-error-container: #ffdad6;
  --mat-sys-on-error-container: #93000a;

  --mat-sys-outline: #74777f;
  --mat-sys-outline-variant: #c4c6d0;
  --mat-sys-scrim: #000000;
  --mat-sys-shadow: #000000;
}
```

### 2.2 `[data-seed="azure"][data-theme="dark"]`

Note the custom subtler `--mat-sys-outline-variant: #2d3038` override for dark-mode hairlines.

```css
[data-seed="azure"][data-theme="dark"] {
  --mat-sys-background: #121316;
  --mat-sys-surface: #121316;
  --mat-sys-surface-bright: #38393c;
  --mat-sys-surface-dim: #121316;
  --mat-sys-surface-container-lowest: #0d0e11;
  --mat-sys-surface-container-low: #1a1b1f;
  --mat-sys-surface-container: #1f2022;
  --mat-sys-surface-container-high: #292a2c;
  --mat-sys-surface-container-highest: #343537;
  --mat-sys-surface-variant: #44474e;
  --mat-sys-surface-tint: #abc7ff;

  --mat-sys-on-background: #e3e2e6;
  --mat-sys-on-surface: #e3e2e6;
  --mat-sys-on-surface-variant: #c4c6d0;
  --mat-sys-inverse-surface: #e3e2e6;
  --mat-sys-inverse-on-surface: #2f3033;

  --mat-sys-primary: #abc7ff;
  --mat-sys-on-primary: #002f65;
  --mat-sys-primary-container: #00458f;
  --mat-sys-on-primary-container: #d7e3ff;
  --mat-sys-inverse-primary: #005cbb;

  --mat-sys-secondary: #bec6dc;
  --mat-sys-on-secondary: #283041;
  --mat-sys-secondary-container: #3e4759;
  --mat-sys-on-secondary-container: #dae2f9;

  --mat-sys-error: #ffb4ab;
  --mat-sys-on-error: #690005;
  --mat-sys-error-container: #93000a;
  --mat-sys-on-error-container: #ffdad6;

  --mat-sys-outline: #8e9099;
  --mat-sys-outline-variant: #2d3038;
  --mat-sys-scrim: #000000;
  --mat-sys-shadow: #000000;
}
```

---

## 3. Optional Color Seeds (`violet`, `green`, `orange`, `red`)

| Seed | Mode | `--mat-sys-primary` | `--mat-sys-primary-container` | `--mat-sys-on-primary-container` | `--mat-sys-surface` | `--mat-sys-surface-container` | `--mat-sys-outline-variant` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `violet` | light | `#7d00fa` | `#ecdcff` | `#5f00c0` | `#fef8fc` | `#f2ecf1` | `#cbc4cf` |
| `violet` | dark | `#d5baff` | `#5f00c0` | `#ecdcff` | `#151316` | `#211f22` | `#332f37` |
| `green` | light | `#026e00` | `#77ff61` | `#015300` | `#f9faf3` | `#eeeee7` | `#c3c8bc` |
| `green` | dark | `#02e600` | `#015300` | `#77ff61` | `#121410` | `#1e201c` | `#2c3229` |
| `orange` | light | `#964900` | `#ffdcc7` | `#723600` | `#fff8f5` | `#f8ebe6` | `#d7c3b8` |
| `orange` | dark | `#ffb787` | `#723600` | `#ffdcc7` | `#181210` | `#241e1b` | `#3a2e26` |
| `red` | light | `#ba005c` | `#ffd9e1` | `#8f0045` | `#fff8f8` | `#f7ebec` | `#d6c2c5` |
| `red` | dark | `#ffb1c5` | `#8f0045` | `#ffd9e1` | `#171213` | `#241e1f` | `#3a2d30` |

---

## 4. Shape, Elevation & View Transitions

### 4.1 M3 Corner Radii & Elevation

```css
:root {
  --mat-sys-corner-extra-small: 4px;
  --mat-sys-corner-small: 8px;
  --mat-sys-corner-medium: 12px;
  --mat-sys-corner-large: 16px;
  --mat-sys-corner-extra-large: 28px;
  --mat-sys-corner-full: 9999px;

  --mat-sys-level1: 0px 2px 1px -1px rgba(0, 0, 0, 0.2),
    0px 1px 1px 0px rgba(0, 0, 0, 0.14), 0px 1px 3px 0px rgba(0, 0, 0, 0.12);
  --mat-sys-level2: 0px 3px 3px -2px rgba(0, 0, 0, 0.2),
    0px 3px 4px 0px rgba(0, 0, 0, 0.14), 0px 1px 8px 0px rgba(0, 0, 0, 0.12);
}
```

### 4.2 Directional View Transitions

```css
::view-transition {
  background: var(--mat-sys-surface);
}
::view-transition-old(topbar) {
  display: none;
}
::view-transition-new(topbar) {
  animation: none;
}
::view-transition-old(root) {
  animation: page-fade-out 90ms cubic-bezier(0.3, 0, 0.8, 0.15) both;
}
::view-transition-new(root) {
  animation: page-fade-in-scale 0.21s cubic-bezier(0.05, 0.7, 0.1, 1) 90ms both;
}

@keyframes page-fade-out {
  to {
    opacity: 0;
  }
}
@keyframes page-fade-in-scale {
  0% {
    opacity: 0;
    transform: scale(0.98);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
