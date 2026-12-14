# Hermes ASCII Wallpapers (`abyssal-glass`)

**20 original procedural animated ASCII wallpapers** paired with an **adaptive dark & light frosted Glass UI** and **click-anywhere sonar ripples** — packaged as a single standalone [Hermes Desktop](https://github.com/NousResearch/hermes-agent) plugin (`plugin.js`) with **no external skin file and no `app.asar` patches required**.

![Abyssal Whale — Default Glass Theme & Click Sonar Ripples](assets/preview-abyssal.png)

---

## Features

- **20 Original Procedural ASCII Scenes** rendered in real time at a budgeted 20 fps via an offscreen glyph-atlas engine (16 dark themes + 4 light themes).
- **Adaptive Dark & Light Glass UI**: Automatically harmonizes Hermes Desktop's window canvas, sidebar rail, message cards, user bubbles, composer dock, and CTA button contrast with the active scene (or toggle **Glass UI theming** off to keep Hermes' default theme).
- **Zero `app.asar` Patching & No External Skin Required**: Loads cleanly through the official `@hermes/plugin-sdk` runtime plugin surface and persists preferences in plugin storage.
- **Click-Anywhere Sonar Ripples & Agent Reactivity**:
  - Clicking anywhere spawns localized ASCII glyph & ring ripples tinted to the active palette.
  - Running agents accelerate scene current/flow smoothly and trigger a completion shockwave from the composer upon turn finish.
- **Built-in Visual Gallery (`Ctrl+Alt+W`)**: Searchable modal gallery with live miniature animated `<canvas>` previews, category sections, Dark/Light/Favorites filters, and instant shuffle.
- **4 Character Sets & 3 Grid Scales**: Switch live between `ASCII`, `Braille`, `Blocks`, and `Katakana` ramps, plus `Fine`, `Normal`, and `Chunky` cell sizes.
- **Accessibility & Flicker-Free Compositor**: Respects `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast`, and avoids Chromium multi-layer `backdrop-filter` flicker above the composer dock.
- **100% Local**: Zero network calls, telemetry, or external runtime dependencies.

---

## Scene Gallery

| | | |
|:---:|:---:|:---:|
| ![Koi Sanctuary](assets/preview-koi.png)<br>**Koi Sanctuary** *(Dark · Ocean & Nature)* | ![Neon Monsoon](assets/preview-monsoon.png)<br>**Neon Monsoon** *(Dark · City & Rain)* | ![Sakura Breeze](assets/preview-sakura.png)<br>**Sakura Breeze** *(Light · Frosted Blossom)* |
| ![Synthwave Horizon](assets/preview-synthwave.png)<br>**Synthwave Horizon** *(Dark · Retro 3D Grid)* | ![Borealis Veil](assets/preview-borealis.png)<br>**Borealis Veil** *(Dark · Arctic Aurora)* | ![Terminal Cascade](assets/preview-cascade.png)<br>**Terminal Cascade** *(Dark · Digital Rain)* |
| ![Coral Reef](assets/preview-coral.png)<br>**Coral Reef** *(Dark · Tropical Lagoon)* | ![Crimson Torii](assets/preview-torii.png)<br>**Crimson Torii** *(Dark · Autumn Lake)* | ![Ember Caldera](assets/preview-volcano.png)<br>**Ember Caldera** *(Dark · Molten Ridge)* |
| ![Solar Corona](assets/preview-eclipse.png)<br>**Solar Corona** *(Dark · Solar Eclipse)* | ![Silicon Pulse](assets/preview-circuit.png)<br>**Silicon Pulse** *(Dark · PCB Traces)* | ![Matcha Bamboo](assets/preview-bamboo.png)<br>**Matcha Bamboo** *(Light · Washi Zen)* |

### All 20 Included Scenes

| Scene | ID | Mode | Category | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Abyssal Whale** *(default)* | `abyssal-tide` | Dark | Ocean & Water | Swimming whale with undulating fluke, bubble trail, ocean currents & depth shafts |
| **Biolum Swell** | `biolum-swell` | Dark | Ocean & Water | Rolling bioluminescent wave crests beneath twinkling night stars |
| **Koi Sanctuary** | `koi-sanctuary` | Dark | Ocean & Water | Serpentine koi gliding past notched lotus pads and water ripples |
| **Pelagic Jellyfish** | `pelagic-drift` | Dark | Ocean & Water | Pulsing bioluminescent jellyfish ascending with swaying tentacles |
| **Coral Reef** | `coral-atoll` | Dark | Ocean & Water | Branching turquoise & coral reef towers with darting fish schools & buoyant bubbles |
| **Obsidian Maelstrom** | `maelstrom-vortex` | Dark | Ocean & Water | Deep abyssal spiral whirlpool arms swirling around a dark central eye |
| **Neon Monsoon** | `neon-monsoon` | Dark | City, Nature & Light | Layered midnight skyscrapers with neon signs, glowing windows, rain & street shimmer |
| **Firefly Hollow** | `firefly-hollow` | Dark | City, Nature & Light | Nocturnal conifer ridges lit by drifting fireflies on Lissajous paths |
| **Synthwave Horizon** | `synth-horizon` | Dark | City, Nature & Light | Segmented sunset horizon above an infinite 3D scrolling synth grid |
| **Ember Caldera** | `volcanic-ember` | Dark | City, Nature & Light | Glowing volcanic crater rim, bubbling magma core & rising ember sparks |
| **Crimson Torii** | `autumn-torii` | Dark | City, Nature & Light | Lakeside Japanese Torii gate with water reflection, stone lantern & maple leaves |
| **Borealis Veil** | `borealis-veil` | Dark | Cosmos & Code | Vertical auroral curtains undulating over polar ridge silhouettes |
| **Terminal Cascade** | `cyber-cascade` | Dark | Cosmos & Code | Variable-speed falling phosphor character streams |
| **Deep Nebula** | `starfield-nebula` | Dark | Cosmos & Code | Rotating logarithmic spiral galaxy with cosmic dust & twinkling stars |
| **Solar Corona** | `solar-eclipse` | Dark | Cosmos & Code | Total solar eclipse with diamond-ring rim & fiery radial plasma flares |
| **Silicon Pulse** | `cyber-circuit` | Dark | Cosmos & Code | PCB circuit board traces, IC chip pads & electric data pulses |
| **Sakura Breeze** | `sakura-breeze` | Light | Minimal & Light | Curved cherry blossom boughs (`✿`) with drifting spring petals over blush glass |
| **Morning Mist** | `glacier-morning` | Light | Minimal & Light | Calm daylight Nordic clouds and gliding seabirds for high daytime contrast |
| **Matcha Bamboo** | `bamboo-zen` | Light | Minimal & Light | Segmented sage bamboo stalks swaying beside sunlit dust motes on Washi paper |
| **Ivory Dunes** | `sunlit-dunes` | Light | Minimal & Light | Sunlit warm terracotta sand dunes & desert breeze grains under morning light |

---

## Installation

### Option 1: Install Inside Hermes Desktop (Recommended)

Because `plugin.js` sits directly at the repository root, Hermes Desktop can install it straight from GitHub:

1. Open **Hermes Desktop** → **Settings** → **Plugins** → **Install from GitHub**.
2. Paste the repository URL or slug:
   ```text
   https://github.com/rakasyau/hermes-ascii-wallpaper
   ```
   *(or `rakasyau/hermes-ascii-wallpaper`)*
3. If you previously enabled a custom skin for glass styling, switch back to the stock skin so the plugin manages all glass surfaces cleanly:
   ```bash
   hermes skin use default
   ```
4. Reload desktop plugins via **`Ctrl+K`** → **Reload desktop plugins** (or restart Hermes Desktop).

### Option 2: Manual Local Install

Download `plugin.js` (or clone this repository) into Hermes Desktop's `desktop-plugins` folder:

- **Windows (PowerShell)**:
  ```powershell
  $dest = Join-Path $env:LOCALAPPDATA "hermes\desktop-plugins\hermes-ascii-wallpaper"
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  Invoke-WebRequest "https://raw.githubusercontent.com/rakasyau/hermes-ascii-wallpaper/main/plugin.js" -OutFile (Join-Path $dest "plugin.js")
  ```
- **macOS / Linux**:
  ```bash
  mkdir -p ~/.hermes/desktop-plugins/hermes-ascii-wallpaper
  curl -fsSL https://raw.githubusercontent.com/rakasyau/hermes-ascii-wallpaper/main/plugin.js \
    -o ~/.hermes/desktop-plugins/hermes-ascii-wallpaper/plugin.js
  ```

Then press **`Ctrl+K`** → **Reload desktop plugins** (or `Ctrl+R`) inside Hermes Desktop.

### Option 3: Browser Live Preview (No Hermes Required)

Download or clone the repository and open [`preview.html`](preview.html) directly in Chrome, Edge, or Firefox to test all 20 scenes, character sets, busy mode, and click-anywhere sonar ripples interactively.

---

## Controls & Shortcuts

| Trigger | Action |
| :--- | :--- |
| **`Ctrl+Alt+W`** *(or `Cmd+Alt+W` on macOS)* | Open / close the **20-Scene Visual ASCII Gallery** |
| **Top-right Titlebar Palette Button** | Open the Visual ASCII Gallery |
| **Bottom-right Status Bar Chip** | Open quick controls popover (theme name, glyph ramp, intensity, toggles) |
| **`Ctrl+K` → Command Palette** | Access *Open theme gallery*, *Randomize wallpaper*, *Next wallpaper*, *Cycle glyph style*, *Trigger sonar ripple*, *Toggle Glass UI theming*, and *Toggle animation* |
| **Settings → Appearance / Abyssal ASCII Gallery** | Full persistent settings panel with live scene preview card |
| **Left Click Anywhere** | Emit a localized ASCII + sonar ring ripple centered at the cursor *(toggleable)* |

---

## Architecture Notes

- Single self-contained ESM module ([`plugin.js`](plugin.js), ~112 KB) importing only `@hermes/plugin-sdk`, `react`, and `react/jsx-runtime`.
- Offscreen canvas sprite sheets (`MAX_CACHE = 24`) pre-rasterize glyph ramps per theme palette and scale, blitting active cells with `createBudgetedLoop({ fps: 20 })`.
- Clean teardown via `ctx.onDispose()` removes injected `<style>` tags, `<canvas>`, root `data-abyssal-*` attributes, listeners, and cached offscreen surfaces when disabled or unloaded.

---

## License

Released under the [MIT License](LICENSE).
