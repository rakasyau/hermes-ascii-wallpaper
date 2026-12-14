// abyssal-glass — Original Live Procedural ASCII Wallpapers & Adaptive Glass UI Plugin for Hermes Desktop.
// Plain self-contained ESM loaded directly by Hermes Desktop (no compilation, no external skin, no app.asar patch).

import {
  APPEARANCE_AREAS,
  atom,
  Badge,
  Button,
  createBudgetedLoop,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  host,
  icons,
  KEYBINDS_AREA,
  ListRow,
  PALETTE_AREA,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SearchField,
  SegmentedControl,
  STATUSBAR_AREAS,
  Tip,
  ToggleRow,
  useValue
} from '@hermes/plugin-sdk'
import { useEffect, useMemo, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'

const ID = 'abyssal-glass'
const ATTR = 'data-abyssal-canvas'
const THEME_ATTR = 'data-abyssal-theme'
const THEME_MODE_ATTR = 'data-abyssal-mode'
const CANVAS_ID = 'hermes-abyssal-canvas'
const STYLE_ID = 'hermes-abyssal-glass-style'
const THEME_VARS_STYLE_ID = 'hermes-abyssal-theme-vars'
const THEME_STYLE_ID = 'hermes-abyssal-theme-style'
const DEFAULT_THEME_ID = 'abyssal-tide'

const LEGACY_THEME_ALIAS = {
  apple: 'abyssal-tide',
  abyssal: 'abyssal-tide',
  deepwhale: 'abyssal-tide',
  biolum: 'biolum-swell',
  jade: 'koi-sanctuary',
  koi: 'koi-sanctuary',
  jelly: 'pelagic-drift',
  rain: 'neon-monsoon',
  sakura: 'sakura-breeze',
  aurora: 'borealis-veil',
  code: 'cyber-cascade',
  retro: 'synth-horizon',
  velvet: 'synth-horizon',
  amber: 'firefly-hollow',
  galaxy: 'starfield-nebula',
  clouds: 'glacier-morning'
}

const CATEGORIES = [
  { id: 'ocean', label: 'Ocean & Water' },
  { id: 'sky', label: 'City, Nature & Light' },
  { id: 'space', label: 'Cosmos & Code' },
  { id: 'light', label: 'Minimal & Light' }
]
const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))

const GLYPH_RAMPS = {
  ascii: { density: ' .,:;-~=+*#%@', accents: ['o', '~', '\\', '/', '|', '✦', '✿', '·'] },
  braille: { density: ' ⠁⠃⠇⠏⠟⠿⡿⣿⣀⣤⣶⣷', accents: ['⠶', '≋', '⠑', '⠌', '⡇', '✦', '✿', '⠂'] },
  blocks: { density: ' ·∙░▒▓█▄▀▌▐▉█', accents: ['●', '≈', '╲', '╱', '│', '◆', '❖', '·'] },
  katakana: { density: ' ･ｰｸｻｼｽﾀﾅﾊﾋﾌﾓ', accents: ['ロ', 'ミ', 'ヽ', 'ノ', '｜', '✶', '❀', '･'] }
}

const GLYPHS = [
  { id: 'ascii', label: 'ASCII' },
  { id: 'braille', label: 'Braille' },
  { id: 'blocks', label: 'Blocks' },
  { id: 'katakana', label: 'Katakana' }
]

const SCALES = [
  { id: 'fine', label: 'Fine', cellPx: 11 },
  { id: 'normal', label: 'Normal', cellPx: 14 },
  { id: 'chunky', label: 'Large', cellPx: 18 }
]

const INTENSITIES = [
  { id: 'subtle', label: 'Subtle', gain: 0.62 },
  { id: 'balanced', label: 'Balanced', gain: 0.88 },
  { id: 'vivid', label: 'Vivid', gain: 1.0 }
]

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'favorites', label: '★ Favorites' },
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' }
]

const THEMES = [
  {
    id: 'abyssal-tide',
    name: 'Abyssal Whale',
    category: 'ocean',
    light: false,
    tags: 'ocean whale deep sea blue cyan apple glass default',
    sky: '#040c16',
    horizon: '#061a2d',
    abyss: '#030811',
    beam: '#2dd4ff',
    chrome: '#07111d',
    panel: '#0a1624',
    card: '#0e1d30',
    fg: '#eaf4fa',
    muted: '#93b4c8',
    border: '#1f425e',
    accent: '#78e8ff',
    palette: ['#185378', '#248ab3', '#49c5e0', '#8ef2ff', '#dffcff']
  },
  {
    id: 'biolum-swell',
    name: 'Biolum Swell',
    category: 'ocean',
    light: false,
    tags: 'waves ocean sea night cyan teal',
    sky: '#030a12',
    horizon: '#051f2c',
    abyss: '#04121b',
    beam: '#22f2d2',
    chrome: '#06111b',
    panel: '#081826',
    card: '#0c2335',
    fg: '#e8fbfa',
    muted: '#8cc0c2',
    border: '#1c4d59',
    accent: '#2cf5d4',
    palette: ['#0f5e6e', '#179ca8', '#2ce8cf', '#98fff0', '#e2fffa']
  },
  {
    id: 'koi-sanctuary',
    name: 'Koi Sanctuary',
    category: 'ocean',
    light: false,
    tags: 'koi fish pond zen jade green lotus',
    sky: '#0a1c17',
    horizon: '#12332a',
    abyss: '#081512',
    beam: '#6de3b5',
    chrome: '#0d221c',
    panel: '#102922',
    card: '#16382f',
    fg: '#edf6ee',
    muted: '#9ec4b0',
    border: '#2d5c4a',
    accent: '#f4be6a',
    palette: ['#2c7359', '#6fb876', '#f28c44', '#e44f3c', '#f8f2e4']
  },
  {
    id: 'pelagic-drift',
    name: 'Pelagic Jellyfish',
    category: 'ocean',
    light: false,
    tags: 'jellyfish deep sea purple violet ocean bioluminescent',
    sky: '#09091c',
    horizon: '#141738',
    abyss: '#060714',
    beam: '#a47eff',
    chrome: '#0c0d24',
    panel: '#10122e',
    card: '#191d42',
    fg: '#f2efff',
    muted: '#aaa6cf',
    border: '#35396e',
    accent: '#ee9ae5',
    palette: ['#3d4a96', '#7968d6', '#c580e8', '#f5b3ea', '#fff0fb']
  },
  {
    id: 'neon-monsoon',
    name: 'Neon Monsoon',
    category: 'sky',
    light: false,
    tags: 'rain monsoon city skyscrapers skyline cyberpunk night neon',
    sky: '#080d1a',
    horizon: '#121d38',
    abyss: '#060912',
    beam: '#4ea8ff',
    chrome: '#0b1121',
    panel: '#0f162b',
    card: '#17213d',
    fg: '#e9effb',
    muted: '#99aac8',
    border: '#2f4168',
    accent: '#ffd166',
    palette: ['#263c66', '#5686c8', '#7acbff', '#ff649d', '#ffd778']
  },
  {
    id: 'firefly-hollow',
    name: 'Firefly Hollow',
    category: 'sky',
    light: false,
    tags: 'forest woods fireflies nature night cozy',
    sky: '#07140f',
    horizon: '#10261b',
    abyss: '#040c08',
    beam: '#95c95b',
    chrome: '#091812',
    panel: '#0d2018',
    card: '#142e22',
    fg: '#f1f5e4',
    muted: '#a4b898',
    border: '#2d4d38',
    accent: '#d4eb78',
    palette: ['#18422c', '#2c6b42', '#70a848', '#cbe063', '#f9ffbd']
  },
  {
    id: 'borealis-veil',
    name: 'Borealis Veil',
    category: 'space',
    light: false,
    tags: 'aurora northern lights snow mountain stars arctic',
    sky: '#051118',
    horizon: '#0b2230',
    abyss: '#040a10',
    beam: '#4fe8b2',
    chrome: '#07151f',
    panel: '#0b1c29',
    card: '#12293b',
    fg: '#ecf7f7',
    muted: '#96b9bd',
    border: '#234a5c',
    accent: '#68f2b8',
    palette: ['#1e5e7a', '#2ca898', '#68f2b8', '#b08aff', '#e8f5ff']
  },
  {
    id: 'cyber-cascade',
    name: 'Terminal Cascade',
    category: 'space',
    light: false,
    tags: 'matrix code rain digital hacker green katakana',
    sky: '#020b05',
    horizon: '#051a0c',
    abyss: '#010703',
    beam: '#28c45e',
    chrome: '#041008',
    panel: '#06160b',
    card: '#0b2413',
    fg: '#dfffea',
    muted: '#83bf96',
    border: '#194d29',
    accent: '#49f282',
    palette: ['#0d451e', '#1a853c', '#33cf67', '#86ffaf', '#ebfff2']
  },
  {
    id: 'synth-horizon',
    name: 'Synthwave Horizon',
    category: 'sky',
    light: false,
    tags: 'retro 80s sun grid purple pink synthwave sunset',
    sky: '#110524',
    horizon: '#2a0d47',
    abyss: '#120426',
    beam: '#ff52b8',
    chrome: '#15072b',
    panel: '#1b0936',
    card: '#27104a',
    fg: '#fbeeff',
    muted: '#c3a4db',
    border: '#542a7d',
    accent: '#ff66c4',
    palette: ['#7b269c', '#ff479e', '#ff8e47', '#ffe066', '#6be5ff']
  },
  {
    id: 'starfield-nebula',
    name: 'Deep Nebula',
    category: 'space',
    light: false,
    tags: 'galaxy stars nebula cosmos space violet',
    sky: '#070516',
    horizon: '#120e36',
    abyss: '#050311',
    beam: '#9c7aff',
    chrome: '#0a081e',
    panel: '#0e0b29',
    card: '#17133d',
    fg: '#f2efff',
    muted: '#aaa2cf',
    border: '#342c6b',
    accent: '#b79cff',
    palette: ['#3b3687', '#6a5fd4', '#b478e8', '#ff9cd6', '#fff2db']
  },
  {
    id: 'sakura-breeze',
    name: 'Sakura Breeze',
    category: 'light',
    light: true,
    tags: 'sakura cherry blossom japan pink spring light bright',
    sky: '#faeaf0',
    horizon: '#fdf4f7',
    abyss: '#f6dfe8',
    beam: '#f2b8cd',
    chrome: '#f7e6ec',
    panel: '#fff7fa',
    card: '#fff3f7',
    fg: '#3f2330',
    muted: '#785564',
    border: '#dfc0cc',
    accent: '#c84b78',
    palette: ['#e59ab4', '#d46c92', '#b0436b', '#6d444d', '#ffffff']
  },
  {
    id: 'glacier-morning',
    name: 'Morning Mist',
    category: 'light',
    light: true,
    tags: 'clouds mist fog minimal clean white blue light',
    sky: '#ebf2f7',
    horizon: '#f7fbfe',
    abyss: '#dce9f2',
    beam: '#8ac8eb',
    chrome: '#e4edf4',
    panel: '#f7fbfe',
    card: '#ffffff',
    fg: '#1f3142',
    muted: '#52687c',
    border: '#c2d3e0',
    accent: '#2f7da3',
    palette: ['#78acc9', '#497fa3', '#2d5b7a', '#b9daee', '#ffffff']
  },
  {
    id: 'coral-atoll',
    name: 'Coral Reef',
    category: 'ocean',
    light: false,
    tags: 'coral reef fish turquoise tropical ocean sea',
    sky: '#031317',
    horizon: '#07272e',
    abyss: '#020c10',
    beam: '#14d8c4',
    chrome: '#05191f',
    panel: '#082128',
    card: '#0c2e38',
    fg: '#eafcf8',
    muted: '#8ec8c6',
    border: '#1a5562',
    accent: '#ff7597',
    palette: ['#136f7d', '#24b8b8', '#78f5e0', '#ff6e91', '#ffd166']
  },
  {
    id: 'maelstrom-vortex',
    name: 'Obsidian Maelstrom',
    category: 'ocean',
    light: false,
    tags: 'whirlpool vortex spiral maelstrom ocean water storm',
    sky: '#040a17',
    horizon: '#0a1d36',
    abyss: '#02060f',
    beam: '#38bdf8',
    chrome: '#060e1f',
    panel: '#09152b',
    card: '#0e203d',
    fg: '#eef6ff',
    muted: '#92b0d4',
    border: '#213c63',
    accent: '#5ce1e6',
    palette: ['#1b4875', '#2c7cb8', '#52cbf5', '#a3f7ff', '#ffffff']
  },
  {
    id: 'volcanic-ember',
    name: 'Ember Caldera',
    category: 'sky',
    light: false,
    tags: 'volcano lava magma fire embers night mountain ridge',
    sky: '#120607',
    horizon: '#290e0c',
    abyss: '#0c0405',
    beam: '#ff6a2b',
    chrome: '#170809',
    panel: '#1f0b0d',
    card: '#2b1113',
    fg: '#fff1e8',
    muted: '#c99c92',
    border: '#592622',
    accent: '#ff8c42',
    palette: ['#5e1c1a', '#b33322', '#f26422', '#ffa630', '#ffe885']
  },
  {
    id: 'autumn-torii',
    name: 'Crimson Torii',
    category: 'sky',
    light: false,
    tags: 'torii shrine japan autumn maple leaves lake twilight',
    sky: '#100918',
    horizon: '#261329',
    abyss: '#09050f',
    beam: '#ff5c4d',
    chrome: '#140b1f',
    panel: '#1b1029',
    card: '#261738',
    fg: '#faf0f0',
    muted: '#bfa6ba',
    border: '#4d2d4a',
    accent: '#ff7659',
    palette: ['#3d2b52', '#8f2430', '#e34234', '#f78c45', '#ffd478']
  },
  {
    id: 'solar-eclipse',
    name: 'Solar Corona',
    category: 'space',
    light: false,
    tags: 'sun solar eclipse corona space flare astronomy gold',
    sky: '#05050a',
    horizon: '#14101f',
    abyss: '#030307',
    beam: '#ffb84d',
    chrome: '#080810',
    panel: '#0e0d1a',
    card: '#161529',
    fg: '#fcf6ec',
    muted: '#b8afc4',
    border: '#332d4a',
    accent: '#ffbe55',
    palette: ['#4d3866', '#9e502d', '#eb8c26', '#ffd266', '#fff9d6']
  },
  {
    id: 'cyber-circuit',
    name: 'Silicon Pulse',
    category: 'space',
    light: false,
    tags: 'circuit pcb microchip hardware tech cyber pulse grid',
    sky: '#040b12',
    horizon: '#0a1d2e',
    abyss: '#02070d',
    beam: '#22e5b8',
    chrome: '#06111c',
    panel: '#091926',
    card: '#0e2536',
    fg: '#e6faf7',
    muted: '#8bb5bd',
    border: '#1b4259',
    accent: '#2ef2c2',
    palette: ['#134059', '#1d758a', '#24d9b5', '#7effe6', '#ffd666']
  },
  {
    id: 'bamboo-zen',
    name: 'Matcha Bamboo',
    category: 'light',
    light: true,
    tags: 'bamboo zen matcha green garden minimal light calm washi',
    sky: '#f2f5ea',
    horizon: '#fbfcf6',
    abyss: '#e6ecd9',
    beam: '#6ab06e',
    chrome: '#ecf1e2',
    panel: '#fafcf5',
    card: '#ffffff',
    fg: '#1f2e22',
    muted: '#566b59',
    border: '#c4d1bd',
    accent: '#2f7d44',
    palette: ['#88ab7e', '#4d8254', '#2a5e35', '#1b4024', '#c97a3a']
  },
  {
    id: 'sunlit-dunes',
    name: 'Ivory Dunes',
    category: 'light',
    light: true,
    tags: 'desert dunes sand warm ivory minimal light terracotta sun',
    sky: '#faf2e6',
    horizon: '#fffaf2',
    abyss: '#f0e2ce',
    beam: '#e89c5e',
    chrome: '#f5ebdc',
    panel: '#fffaf2',
    card: '#ffffff',
    fg: '#38281c',
    muted: '#755c49',
    border: '#decab2',
    accent: '#b8532a',
    palette: ['#cfa378', '#a86e44', '#7d4425', '#d97a38', '#4f2a1a']
  }
]

const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]))

function resolveThemeId(raw) {
  if (raw && THEME_MAP[raw]) return raw
  if (raw && LEGACY_THEME_ALIAS[raw] && THEME_MAP[LEGACY_THEME_ALIAS[raw]]) return LEGACY_THEME_ALIAS[raw]
  return DEFAULT_THEME_ID
}

function getTheme(id) {
  return THEME_MAP[resolveThemeId(id)] || THEMES[0]
}

// ---------------------------------------------------------------------------
// Math & Procedural Noise Primitives (Original)
// ---------------------------------------------------------------------------

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}
const wrapPos = (v, m) => ((v % m) + m) % m
const fract = (v) => v - Math.floor(v)

function hash2(ix, iy) {
  let n = Math.imul(ix | 0, 1597334677) ^ Math.imul(iy | 0, 3812015801)
  n = Math.imul(n ^ (n >>> 15), 2246822519)
  return ((n ^ (n >>> 13)) >>> 0) / 4294967296
}

function valueNoise2(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = x - xi
  const fy = y - yi
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash2(xi, yi)
  const b = hash2(xi + 1, yi)
  const c = hash2(xi, yi + 1)
  const d = hash2(xi + 1, yi + 1)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbm3(x, y) {
  return (
    valueNoise2(x, y) * 0.56 +
    valueNoise2(x * 2.07 + 11.3, y * 2.07 + 5.7) * 0.30 +
    valueNoise2(x * 4.19 + 3.1, y * 4.19 + 29.4) * 0.14
  )
}

function parseHexRgb(hex) {
  const m = String(hex || '').trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (!m) return [120, 180, 210]
  let h = m[1]
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function mixRgb(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t)
  ]
}

function rgbaCss(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`
}

function relativeLuma(rgb) {
  const linear = (c) => {
    const v = c / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(rgb[0]) + 0.7152 * linear(rgb[1]) + 0.0722 * linear(rgb[2])
}

// ---------------------------------------------------------------------------
// Original Procedural ASCII Scene Renderers (12 Scenes)
// ---------------------------------------------------------------------------

/**
 * Each scene populates reusable cell state `out`:
 * - out.v: normalized intensity [0..1]
 * - out.c: palette row index [0..palette.length - 1]
 * - out.g: optional explicit glyph slot (density index 1..12, or accent index 13..20; -1 picks from density)
 * - out.solid: whether to softly tint the underlying cell as part of a silhouette shape
 */
const SCENE_RENDERERS = {
  'abyssal-tide': {
    prep(s, t, aspect) {
      s.wx = wrapPos(t * 0.072 + 0.35, aspect + 0.8) - 0.4
      s.wy = 0.44 + 0.045 * Math.sin(t * 0.62)
      s.bubbles = s.bubbles || Array.from({ length: 10 }, (_, k) => ({ dx: 0, y: 0, k }))
      for (let k = 0; k < s.bubbles.length; k++) {
        const b = s.bubbles[k]
        b.dx = s.wx - 0.16 - hash2(k, 3) * 0.36 + 0.015 * Math.sin(t * 2.1 + k)
        b.y = wrapPos(s.wy - t * (0.045 + hash2(k, 9) * 0.03) - hash2(k, 5) * 0.45, 1.05)
      }
    },
    sample(x, y, t, aspect, s, out, col, row) {
      // Subtle sun shafts slanting down through pelagic water
      const ray = 0.5 + 0.5 * Math.sin((x * 4.2 - y * 2.1) * 2.3 + t * 0.3)
      const shaft = (1 - smoothstep(0.0, 0.88, y)) * Math.pow(ray, 4) * 0.24

      // Parametric swimming whale body + sinusoidal tail fluke
      const dx = x - s.wx
      const dy = y - s.wy
      if (dx > -0.32 && dx < 0.20 && dy > -0.14 && dy < 0.14) {
        const flex = 0.036 * Math.sin(t * 2.5 - dx * 9.5)
        const headBody = dx >= -0.05 && dx <= 0.18 && Math.hypot(dx / 0.18, (dy + 0.004) / 0.076) < 1
        const tailBase = dx < -0.05 && dx > -0.25 && Math.abs(dy - flex * smoothstep(-0.05, -0.23, dx)) < 0.072 * (1 - (-dx - 0.05) / 0.24) + 0.008
        const fluke = dx <= -0.22 && dx > -0.31 && Math.abs(dy - flex) < 0.064 * smoothstep(-0.22, -0.28, dx) && Math.abs(dy - flex) > 0.012
        const fin = dx > -0.02 && dx < 0.06 && dy > 0.04 && dy < 0.12 && Math.abs(dx - (0.04 - (dy - 0.04) * 0.55)) < 0.025
        if (headBody || tailBase || fluke || fin) {
          out.solid = true
          out.v = 0.85
          out.c = dy < -0.038 ? 4 : dy > 0.025 ? 2 : 3
          out.g = dy < -0.03 ? 14 : (col + row) % 3 === 0 ? 5 : 4
          return
        }
      }

      // Trailing bubbles behind whale
      for (let k = 0; k < s.bubbles.length; k++) {
        const b = s.bubbles[k]
        if (Math.hypot(x - b.dx, y - b.y) < 0.013) {
          out.v = 0.88
          out.c = 4
          out.g = 13
          return
        }
      }

      // Five layered ocean currents
      let waveVal = 0
      let waveTier = 0
      for (let w = 0; w < 5; w++) {
        const baseY = 0.18 + w * 0.165
        const cy = baseY + 0.04 * Math.sin(x * (2.5 + w * 0.45) + t * (0.48 + w * 0.12) + w * 1.4) + 0.018 * Math.cos(x * 5.2 - t * 0.35 + w)
        const d = Math.abs(y - cy)
        if (d < 0.038) {
          const hit = (1 - d / 0.038) * (0.42 + w * 0.09)
          if (hit > waveVal) {
            waveVal = hit
            waveTier = Math.min(3, Math.floor(w / 1.4))
          }
        }
      }
      if (waveVal > 0.08) {
        out.v = clamp01(waveVal + shaft * 0.5)
        out.c = waveTier
        out.g = waveVal > 0.55 ? 14 : -1
        return
      }

      // Deep sea snow / bioluminescent specks
      const star = hash2(col * 17 + 3, row * 29 + 7)
      if (star > 0.968) {
        out.v = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.9 + star * 40))
        out.c = 3
        out.g = 20
        return
      }

      if (shaft > 0.06) {
        out.v = shaft
        out.c = 1
      }
    }
  },

  'biolum-swell': {
    sample(x, y, t, _aspect, _s, out, col, row) {
      if (y < 0.34) {
        const star = hash2(col * 23 + 1, row * 31 + 9)
        if (star > 0.974) {
          out.v = 0.38 + 0.56 * (0.5 + 0.5 * Math.sin(t * 2.1 + star * 55))
          out.c = 3
          out.g = star > 0.991 ? 18 : 20
        }
        return
      }
      for (let layer = 0; layer < 6; layer++) {
        const wy = 0.37 + layer * 0.105 + 0.032 * Math.sin(x * (2.4 + layer * 0.4) - t * (0.62 + layer * 0.11) + layer * 1.7) + 0.015 * Math.sin(x * 6.5 + t * 0.45)
        const dist = Math.abs(y - wy)
        if (dist < 0.028) {
          const glow = fbm3(x * 7.5 - t * 1.1, y * 7.5 + layer * 4)
          const crest = (1 - dist / 0.028) * (0.45 + 0.55 * glow)
          out.v = crest
          out.c = glow > 0.56 ? 3 : 2
          out.g = dist < 0.01 ? 14 : -1
          return
        }
      }
      const deep = fbm3(x * 3.8 + t * 0.2, y * 4.5 - t * 0.14)
      if (deep > 0.58) {
        out.v = (deep - 0.58) * 0.85
        out.c = 0
      }
    }
  },

  'koi-sanctuary': {
    prep(s, t, aspect) {
      s.pads = s.pads || [
        [0.14 * aspect, 0.24, 0.085, 0.7],
        [0.86 * aspect, 0.22, 0.095, 3.8],
        [0.84 * aspect, 0.78, 0.105, 2.2],
        [0.16 * aspect, 0.74, 0.075, 5.1]
      ]
      s.koi = [
        { cx: aspect * 0.34, cy: 0.48, rx: aspect * 0.22, ry: 0.24, spd: 0.55, phase: 0, colorA: 2, colorB: 4 },
        { cx: aspect * 0.66, cy: 0.52, rx: aspect * 0.20, ry: 0.22, spd: -0.48, phase: 2.6, colorA: 3, colorB: 4 }
      ]
    },
    sample(x, y, t, _aspect, s, out) {
      // Serpentine koi curves
      for (let f = 0; f < s.koi.length; f++) {
        const k = s.koi[f]
        const headAng = t * k.spd + k.phase
        for (let seg = 0; seg < 11; seg++) {
          const a = headAng - seg * 0.065 * Math.sign(k.spd)
          const sway = Math.sin(t * 4.2 - seg * 0.55) * 0.014 * (seg / 10)
          const px = k.cx + Math.cos(a) * k.rx + sway
          const py = k.cy + Math.sin(a * 1.4) * k.ry
          const rad = seg < 2 ? 0.025 + seg * 0.004 : seg < 8 ? 0.030 * (1 - (seg - 2) * 0.11) : 0.022
          if (Math.hypot(x - px, y - py) < rad) {
            out.solid = true
            out.v = 0.86
            out.c = (seg % 3 === 1) ? k.colorB : k.colorA
            out.g = seg < 2 ? 13 : ((seg + Math.floor(x * 40)) % 2 === 0 ? 8 : 7)
            return
          }
        }
        // Subtle water rings around each koi head
        const hx = k.cx + Math.cos(headAng) * k.rx
        const hy = k.cy + Math.sin(headAng * 1.4) * k.ry
        const rd = Math.hypot(x - hx, y - hy)
        const ring = Math.abs((rd - fract(t * 0.38 + f * 0.5) * 0.24))
        if (rd > 0.04 && rd < 0.24 && ring < 0.012) {
          out.v = (1 - ring / 0.012) * 0.45
          out.c = 0
          out.g = 14
          return
        }
      }

      // Lotus lily pads with leaf notch
      for (let p = 0; p < s.pads.length; p++) {
        const [px, py, pr, rot] = s.pads[p]
        const dx = x - px
        const dy = y - py
        const d = Math.hypot(dx, dy)
        if (d < pr) {
          const ang = Math.atan2(dy, dx) - rot
          const normAng = Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang)))
          if (normAng > 0.28) {
            out.solid = true
            out.v = 0.65
            out.c = d > pr * 0.82 ? 1 : 0
            out.g = d > pr * 0.82 ? 5 : 3
            return
          }
        }
      }

      const pool = fbm3(x * 3.1 + t * 0.15, y * 3.1 - t * 0.1)
      if (pool > 0.62) {
        out.v = (pool - 0.62) * 0.75
        out.c = 0
      }
    }
  },

  'pelagic-drift': {
    prep(s, t, aspect) {
      s.jellies = [
        { x: aspect * 0.22 + 0.03 * Math.sin(t * 0.5), y: wrapPos(0.75 - t * 0.045, 1.35) - 0.18, r: 0.075, p: 0.2 },
        { x: aspect * 0.78 + 0.04 * Math.cos(t * 0.42), y: wrapPos(1.25 - t * 0.038, 1.45) - 0.22, r: 0.095, p: 2.1 },
        { x: aspect * 0.52 + 0.03 * Math.sin(t * 0.6 + 1), y: wrapPos(0.32 - t * 0.052, 1.35) - 0.18, r: 0.06, p: 4.0 }
      ]
    },
    sample(x, y, t, _aspect, s, out, col, row) {
      for (let idx = 0; idx < s.jellies.length; idx++) {
        const j = s.jellies[idx]
        const pulse = 0.84 + 0.16 * Math.sin(t * 2.3 + j.p)
        const dx = (x - j.x) / pulse
        const dy = y - j.y
        // Glowing dome bell
        if (dy <= 0.01 && Math.hypot(dx, dy * 1.35) < j.r) {
          const rim = Math.hypot(dx, dy * 1.35) / j.r
          out.solid = rim < 0.75
          out.v = 0.68 + 0.32 * (1 - rim)
          out.c = rim > 0.72 ? 4 : 3
          return
        }
        // Swaying translucent tentacles below bell
        if (dy > 0.01 && dy < j.r * 3.2) {
          for (let tc = -2; tc <= 2; tc++) {
            const tx = tc * j.r * 0.26 + Math.sin(dy * 24 - t * 3.4 + tc + j.p) * 0.018
            const td = Math.abs(dx - tx)
            if (td < 0.012) {
              const fade = 1 - dy / (j.r * 3.2)
              out.v = fade * (1 - td / 0.012) * 0.9
              out.c = tc % 2 === 0 ? 2 : 1
              out.g = 17
              return
            }
          }
        }
      }
      const spore = hash2(col * 19 + 11, row * 23 + 3)
      if (spore > 0.962) {
        out.v = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.6 + spore * 31))
        out.c = 2
        out.g = 13
      }
    }
  },

  'neon-monsoon': {
    prep(s, _t, aspect) {
      if (s.aspect === aspect && s.fgBuildings) return
      s.aspect = aspect
      // Background silhouette towers sitting behind foreground gaps
      s.bgBuildings = [
        { x0: 0.055 * aspect, x1: 0.145 * aspect, top: 0.21, neon: 2, seed: 11 },
        { x0: 0.190 * aspect, x1: 0.295 * aspect, top: 0.28, neon: 3, seed: 23 },
        { x0: 0.310 * aspect, x1: 0.415 * aspect, top: 0.37, neon: 2, seed: 37 },
        { x0: 0.480 * aspect, x1: 0.595 * aspect, top: 0.34, neon: 4, seed: 53 },
        { x0: 0.625 * aspect, x1: 0.725 * aspect, top: 0.24, neon: 3, seed: 67 },
        { x0: 0.740 * aspect, x1: 0.855 * aspect, top: 0.30, neon: 2, seed: 79 },
        { x0: 0.865 * aspect, x1: 0.960 * aspect, top: 0.27, neon: 3, seed: 97 }
      ]
      // Foreground skyscrapers with crisp borders, stepped crowns, rooftop signs, and masts
      s.fgBuildings = [
        { x0: 0.012 * aspect, x1: 0.105 * aspect, top: 0.29, crownTop: 0.24, crownPad: 0.022 * aspect, antX: 0.058 * aspect, antTop: 0.14, neon: 2, win: 4, seed: 101 },
        { x0: 0.118 * aspect, x1: 0.228 * aspect, top: 0.38, crownTop: 0.33, crownPad: 0.026 * aspect, antX: 0.173 * aspect, antTop: 0.24, neon: 3, win: 4, seed: 113 },
        { x0: 0.240 * aspect, x1: 0.330 * aspect, top: 0.46, crownTop: 0.46, crownPad: 0, antX: 0, antTop: 0, neon: 2, win: 2, seed: 127 },
        { x0: 0.343 * aspect, x1: 0.435 * aspect, top: 0.55, crownTop: 0.52, crownPad: 0.020 * aspect, antX: 0, antTop: 0, neon: 3, win: 4, seed: 139 },
        { x0: 0.448 * aspect, x1: 0.548 * aspect, top: 0.49, crownTop: 0.45, crownPad: 0.025 * aspect, antX: 0.498 * aspect, antTop: 0.37, neon: 2, win: 4, seed: 151 },
        { x0: 0.562 * aspect, x1: 0.650 * aspect, top: 0.57, crownTop: 0.57, crownPad: 0, antX: 0, antTop: 0, neon: 4, win: 2, seed: 163 },
        { x0: 0.664 * aspect, x1: 0.762 * aspect, top: 0.37, crownTop: 0.32, crownPad: 0.024 * aspect, antX: 0.713 * aspect, antTop: 0.23, neon: 2, win: 4, seed: 179 },
        { x0: 0.774 * aspect, x1: 0.880 * aspect, top: 0.27, crownTop: 0.21, crownPad: 0.026 * aspect, antX: 0.827 * aspect, antTop: 0.11, neon: 3, win: 4, seed: 191 },
        { x0: 0.892 * aspect, x1: 0.988 * aspect, top: 0.41, crownTop: 0.37, crownPad: 0.020 * aspect, antX: 0, antTop: 0, neon: 3, win: 4, seed: 211 }
      ]
    },
    sample(x, y, t, aspect, s, out, col, row) {
      const groundY = 0.89

      // Wet street reflections along bottom strip mirroring tower neon hues
      if (y >= groundY) {
        let refColor = 1
        for (let i = 0; i < s.fgBuildings.length; i++) {
          const b = s.fgBuildings[i]
          if (x >= b.x0 && x <= b.x1) {
            refColor = b.neon
            break
          }
        }
        const wave = Math.sin(x * 26 - t * 3.1 + y * 40) * 0.5 + 0.5
        const shimmer = valueNoise2(x * 16 + t * 1.3, y * 14)
        const puddle = shimmer * 0.65 + wave * 0.35
        if (puddle > 0.34) {
          out.solid = puddle > 0.68
          out.v = 0.30 + (puddle - 0.34) * 1.15
          out.c = puddle > 0.66 ? refColor : 1
          out.g = puddle > 0.62 ? 7 : 14
          return
        }
      }

      if (y < groundY) {
        // 1. Foreground skyscrapers with solid facades, crisp edges, cornices, signs, and antennas
        const edgeW = Math.max(0.011, aspect * 0.008)
        const roofH = 0.021
        for (let i = 0; i < s.fgBuildings.length; i++) {
          const b = s.fgBuildings[i]
          // Vertical spire/antenna mast above stepped crown
          if (b.antTop > 0 && Math.abs(x - b.antX) < edgeW * 0.58 && y >= b.antTop && y < b.crownTop) {
            if (y < b.antTop + 0.024) {
              const beacon = 0.45 + 0.55 * Math.sin(t * 3.1 + b.seed)
              out.solid = beacon > 0.62
              out.v = 0.35 + beacon * 0.65
              out.c = 3
              out.g = 18
            } else {
              out.v = 0.82
              out.c = 1
              out.g = 17
            }
            return
          }

          const inMain = x >= b.x0 && x <= b.x1 && y >= b.top
          const inCrown = b.crownPad > 0 && x >= b.x0 + b.crownPad && x <= b.x1 - b.crownPad && y >= b.crownTop && y < b.top
          if (!inMain && !inCrown) continue

          const activeLeft = inCrown ? b.x0 + b.crownPad : b.x0
          const activeRight = inCrown ? b.x1 - b.crownPad : b.x1
          const activeTop = inCrown ? b.crownTop : b.top

          // Crisp illuminated roof cornice
          if (y - activeTop < roofH) {
            out.solid = true
            out.v = 0.92
            out.c = inCrown ? b.neon : 1
            out.g = 7
            return
          }

          // Crisp vertical facade borders
          if (x - activeLeft < edgeW || activeRight - x < edgeW) {
            out.solid = true
            out.v = 0.78
            out.c = 1
            out.g = 17
            return
          }

          // Horizontal neon billboard band just below main roofline
          if (y >= b.top + roofH && y < b.top + roofH + 0.026 && x > b.x0 + edgeW * 1.4 && x < b.x1 - edgeW * 1.4) {
            const signWave = 0.76 + 0.24 * Math.sin(t * 2.2 + b.seed + x * 10)
            out.solid = true
            out.v = signWave
            out.c = b.neon
            out.g = 10
            return
          }

          // Architectural window grid on concrete/steel facade
          const localX = (x - b.x0) * 34
          const localY = (y - b.top) * 28
          const wx = fract(localX)
          const wy = fract(localY)
          const wCol = Math.floor(localX)
          const wRow = Math.floor(localY)
          const inPane = wx > 0.20 && wx < 0.78 && wy > 0.22 && wy < 0.74
          if (inPane) {
            const cellHash = hash2(wCol + b.seed * 7, wRow + b.seed * 13)
            const flicker = Math.sin(t * 0.9 + cellHash * 31) > 0.94 ? 0.18 : 1.0
            if (cellHash > 0.42) {
              out.solid = true
              out.v = (0.78 + 0.22 * cellHash) * flicker
              out.c = cellHash > 0.87 ? b.neon : b.win
              out.g = cellHash > 0.72 ? 10 : 9
              return
            }
            // Dark recessed unlit glass pane
            out.solid = true
            out.v = 0.34
            out.c = 0
            out.g = 2
            return
          }

          // Structural facade mullions and spandrels (still clearly solid silhouette)
          out.solid = true
          out.v = 0.56
          out.c = 0
          out.g = wy <= 0.22 ? 5 : 3
          return
        }

        // 2. Distant background skyline visible between foreground towers
        for (let i = 0; i < s.bgBuildings.length; i++) {
          const bg = s.bgBuildings[i]
          if (x < bg.x0 || x > bg.x1 || y < bg.top) continue
          if (y - bg.top < 0.018 || x - bg.x0 < edgeW * 0.85 || bg.x1 - x < edgeW * 0.85) {
            out.solid = true
            out.v = 0.48
            out.c = 1
            out.g = y - bg.top < 0.018 ? 5 : 17
            return
          }
          const bx = fract((x - bg.x0) * 38)
          const by = fract((y - bg.top) * 32)
          const bgHash = hash2(Math.floor((x - bg.x0) * 38) + bg.seed, Math.floor((y - bg.top) * 32) + bg.seed)
          if (bx > 0.24 && bx < 0.74 && by > 0.26 && by < 0.72 && bgHash > 0.66) {
            out.solid = true
            out.v = 0.58
            out.c = bgHash > 0.88 ? bg.neon : 1
            out.g = 8
            return
          }
          out.solid = true
          out.v = 0.32
          out.c = 0
          out.g = 1
          return
        }
      }

      // 3. Diagonal monsoon rain streaks across open night sky
      const streamX = col + Math.floor(row * 0.25)
      const spd = 12 + hash2(streamX, 7) * 14
      const head = wrapPos(row * 0.07 - t * spd * 0.09 + hash2(streamX, 13) * 10, 1.0)
      if (head < 0.18 && hash2(streamX, 91) > 0.55) {
        out.v = (1 - head / 0.18) * 0.90
        out.c = 2
        out.g = 16
      }
    }
  },

  'firefly-hollow': {
    prep(s, t, aspect) {
      s.flies = s.flies || Array.from({ length: 16 }, (_, k) => ({ k }))
      for (let k = 0; k < s.flies.length; k++) {
        const f = s.flies[k]
        f.x = (hash2(k, 2) * 0.9 + 0.05) * aspect + 0.06 * Math.sin(t * (0.45 + k * 0.05) + k * 1.9)
        f.y = 0.16 + hash2(k, 7) * 0.65 + 0.04 * Math.cos(t * (0.52 + k * 0.04) + k * 2.3)
        f.pulse = Math.pow(0.5 + 0.5 * Math.sin(t * (1.8 + hash2(k, 11) * 1.5) + k * 3.1), 2.2)
      }
    },
    sample(x, y, _t, aspect, s, out) {
      for (let k = 0; k < s.flies.length; k++) {
        const f = s.flies[k]
        const d = Math.hypot(x - f.x, y - f.y)
        if (d < 0.018 && f.pulse > 0.18) {
          out.v = f.pulse
          out.c = 4
          out.g = 18
          return
        }
        if (d < 0.045 && f.pulse > 0.35) {
          out.v = (1 - d / 0.045) * f.pulse * 0.55
          out.c = 3
          return
        }
      }
      // Twin conifer ridge foreground silhouettes
      const pineSlot = Math.floor(x * 5.2)
      const px = (pineSlot + 0.5) / 5.2
      const ph = 0.24 + hash2(pineSlot, 19) * 0.22
      const ty = 1.0 - ph
      if (y > ty) {
        const tier = fract((y - ty) * 14)
        const maxW = 0.045 + ((y - ty) / ph) * 0.065 * (0.65 + 0.35 * tier)
        if (Math.abs(x - px) < maxW || y > 0.91) {
          out.v = 0.42
          out.c = y > 0.90 ? 0 : 1
        }
      } else if (x < 0.12 * aspect || x > 0.88 * aspect) {
        const mist = fbm3(x * 3.0, y * 3.0)
        if (mist > 0.60) {
          out.v = (mist - 0.60) * 0.7
          out.c = 2
        }
      }
    }
  },

  'borealis-veil': {
    sample(x, y, t, _aspect, _s, out, col, row) {
      // Smooth dark arctic ridges with subtle rim highlights
      const ridge1 = 0.81 - 0.10 * Math.pow(Math.abs(Math.sin(x * 1.9 + 0.4)), 1.4) - 0.03 * valueNoise2(x * 6, 1)
      const ridge2 = 0.90 - 0.06 * Math.pow(Math.abs(Math.sin(x * 2.8 + 1.8)), 1.5)
      if (y > ridge2) {
        out.solid = true
        out.v = 0.48
        out.c = 0
        out.g = 2
        return
      }
      if (y > ridge1) {
        const isRim = y < ridge1 + 0.015
        out.solid = true
        out.v = isRim ? 0.75 : 0.38
        out.c = isRim ? 4 : 0
        out.g = isRim ? 4 : 1
        return
      }

      // Shimmering aurora curtains vertically folded
      const ribbonA = 0.26 + 0.08 * Math.sin(x * 2.2 + t * 0.42) + 0.035 * Math.cos(x * 4.5 - t * 0.31)
      const dyA = y - ribbonA
      if (dyA > -0.22 && dyA < 0.24) {
        const fold = Math.exp(-dyA * dyA * 22) * (0.45 + 0.55 * valueNoise2(x * 6.5 + t * 0.55, y * 1.2))
        if (fold > 0.14) {
          out.v = clamp01(fold * 1.15)
          out.c = dyA < -0.02 ? 3 : fold > 0.52 ? 2 : 1
          out.g = dyA < 0.06 && fold > 0.34 ? 17 : -1
          return
        }
      }

      const star = hash2(col * 13 + 7, row * 29 + 5)
      if (star > 0.968) {
        out.v = 0.45 + 0.48 * Math.sin(t * 1.7 + star * 50)
        out.c = 4
        out.g = 20
      }
    }
  },

  'cyber-cascade': {
    sample(_x, _y, t, _aspect, _s, out, col, row) {
      if (col % 2 !== 0 && hash2(col, 2) > 0.35) return
      const speed = 7 + hash2(col, 11) * 11
      const streamLen = 10 + Math.floor(hash2(col, 5) * 14)
      const headRow = wrapPos(t * speed + hash2(col, 3) * 60, 56 + streamLen)
      const distBehind = headRow - row
      if (distBehind >= 0 && distBehind < streamLen) {
        const k = 1 - distBehind / streamLen
        out.v = k
        out.c = distBehind < 1.2 ? 4 : distBehind < 4 ? 3 : distBehind < 8 ? 2 : 1
        out.g = 1 + Math.floor(hash2(col, row + Math.floor(t * (distBehind < 2 ? 12 : 3))) * 11)
      }
    }
  },

  'synth-horizon': {
    sample(x, y, t, aspect, _s, out) {
      const mid = aspect * 0.5
      const horizon = 0.56

      if (y < horizon) {
        // Segmented retro sun disk
        const sd = Math.hypot(x - mid, (y - 0.34) * 1.08)
        if (sd < 0.22) {
          const sliceGap = y > 0.31 && fract((y - 0.31) * 26) < (y - 0.31) * 1.9
          if (!sliceGap) {
            out.solid = true
            out.v = 0.96
            out.c = y < 0.27 ? 3 : y < 0.39 ? 2 : 1
            return
          }
        }
        // Flanking pyramid peaks at horizon edges
        const edgeDist = Math.abs(x - mid)
        if (edgeDist > aspect * 0.16) {
          const mh = 0.14 * Math.pow(Math.abs(Math.sin(x * 3.8 + 0.6)), 1.3)
          if (y > horizon - mh) {
            out.solid = true
            out.v = 0.65
            out.c = 0
            return
          }
        }
        const skyStar = valueNoise2(x * 18, y * 18)
        if (skyStar > 0.88) {
          out.v = 0.42
          out.c = 4
          out.g = 20
        }
        return
      }

      // 3D scrolling perspective ground grid
      const depth = Math.max(0.03, y - horizon)
      const gx = fract(((x - mid) / depth) * 0.45 + 100)
      const gz = fract(0.32 / depth + t * 1.45)
      if (gx < 0.08 || gx > 0.92 || gz < 0.12) {
        out.v = clamp01(0.35 + (1 - depth) * 0.65)
        out.c = 4
        out.g = gz < 0.12 ? 14 : gx < 0.5 ? 16 : 15
      }
    }
  },

  'starfield-nebula': {
    sample(x, y, t, aspect, _s, out, col, row) {
      const dx = x - aspect * 0.5
      const dy = (y - 0.48) * 1.15
      const r = Math.hypot(dx, dy)
      const ang = Math.atan2(dy, dx)
      const armPhase = Math.cos(ang * 2 - Math.log(r + 0.08) * 3.8 + t * 0.35)
      const spiral = Math.exp(-r * 2.4) * (0.48 + 0.52 * armPhase) + fbm3(x * 3.1 + t * 0.08, y * 3.1 - t * 0.06) * 0.38
      if (r < 0.065) {
        out.v = 1 - r / 0.065
        out.c = 4
        return
      }
      if (spiral > 0.32) {
        out.v = clamp01((spiral - 0.32) * 1.55)
        out.c = spiral > 0.72 ? 3 : spiral > 0.52 ? 2 : 1
        return
      }
      const star = hash2(col * 31 + 3, row * 17 + 19)
      if (star > 0.964) {
        out.v = 0.38 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + star * 61))
        out.c = 4
        out.g = star > 0.988 ? 18 : 20
      }
    }
  },

  'sakura-breeze': {
    prep(s, t, aspect) {
      s.petals = s.petals || Array.from({ length: 24 }, (_, k) => ({ k }))
      for (let k = 0; k < s.petals.length; k++) {
        const p = s.petals[k]
        p.x = wrapPos(hash2(k, 1) * aspect + t * (0.09 + hash2(k, 4) * 0.05) + 0.04 * Math.sin(t * 1.6 + k), aspect + 0.2) - 0.1
        p.y = wrapPos(hash2(k, 2) + t * (0.075 + hash2(k, 7) * 0.04), 0.92)
      }
    },
    sample(x, y, t, aspect, s, out) {
      // Drifting blossom petals on spring breeze
      for (let k = 0; k < s.petals.length; k++) {
        const p = s.petals[k]
        if (Math.hypot(x - p.x, y - p.y) < 0.015) {
          out.v = 0.95
          out.c = k % 3 === 0 ? 1 : 0
          out.g = k % 2 === 0 ? 19 : 20
          return
        }
      }

      // Curved sakura boughs & scalloped blossom clusters in upper corners
      const swayL = 0.012 * Math.sin(t * 0.7 + x * 4)
      const branchL = x < aspect * 0.30 && Math.abs(y - (0.06 + x * 0.46 + swayL)) < 0.014
      const branchR = x > aspect * 0.70 && Math.abs(y - (0.08 + (aspect - x) * 0.42 - swayL)) < 0.014
      if (branchL || branchR) {
        out.solid = true
        out.v = 0.88
        out.c = 3
        out.g = branchL ? 15 : 16
        return
      }
      const inBloom =
        Math.hypot(x - aspect * 0.09, y - 0.11 - swayL) < 0.095 ||
        Math.hypot(x - aspect * 0.22, y - 0.17 - swayL) < 0.075 ||
        Math.hypot(x - aspect * 0.29, y - 0.21 - swayL) < 0.045 ||
        Math.hypot(x - aspect * 0.91, y - 0.12 + swayL) < 0.092 ||
        Math.hypot(x - aspect * 0.78, y - 0.18 + swayL) < 0.072 ||
        Math.hypot(x - aspect * 0.71, y - 0.20 + swayL) < 0.044
      if (inBloom) {
        const n = valueNoise2(x * 16 + t * 0.3, y * 16)
        if (n > 0.26) {
          out.v = 0.65 + 0.35 * n
          out.c = n > 0.68 ? 2 : n > 0.45 ? 1 : 0
          out.g = n > 0.55 ? 19 : 9
          return
        }
      }

      // Tranquil pastel blossom reflection along water edge
      if (y > 0.86) {
        const rip = Math.sin(y * 75 - t * 2.2) * 0.5 + 0.5
        if (rip > 0.68) {
          out.v = (rip - 0.68) * 1.4
          out.c = 0
          out.g = 14
        }
      }
    }
  },

  'glacier-morning': {
    prep(s, t, aspect) {
      s.clouds = [
        [wrapPos(aspect * 0.16 + t * 0.018, aspect + 0.6) - 0.3, 0.19, 0.14],
        [wrapPos(aspect * 0.78 + t * 0.014, aspect + 0.6) - 0.3, 0.15, 0.12],
        [wrapPos(aspect * 0.48 + t * 0.022, aspect + 0.6) - 0.3, 0.30, 0.11]
      ]
      s.birds = Array.from({ length: 4 }, (_, k) => ({
        x: wrapPos(t * 0.045 + k * 0.09, aspect + 0.3) - 0.15,
        y: 0.25 + k * 0.02 + 0.008 * Math.sin(t * 2.4 + k)
      }))
    },
    sample(x, y, _t, _aspect, s, out) {
      for (let b = 0; b < s.birds.length; b++) {
        if (Math.hypot(x - s.birds[b].x, y - s.birds[b].y) < 0.016) {
          out.v = 0.90
          out.c = 2
          out.g = 14
          return
        }
      }
      for (let k = 0; k < s.clouds.length; k++) {
        const [cx, cy, cr] = s.clouds[k]
        const dx = x - cx
        const dy = y - cy
        if (dy < 0.02 && (Math.hypot(dx, dy * 1.4) < cr || Math.hypot(dx - cr * 0.55, dy * 1.3 + 0.015) < cr * 0.72 || Math.hypot(dx + cr * 0.52, dy * 1.3 + 0.012) < cr * 0.68)) {
          out.solid = true
          out.v = 0.72
          out.c = dy > -0.018 ? 1 : 0
          out.g = dy > -0.018 ? 5 : 3
          return
        }
      }
      const mist = fbm3(x * 2.2, y * 2.2)
      if (y > 0.68 && mist > 0.45) {
        out.v = (y - 0.68) * 1.6 * mist
        out.c = 1
      }
    }
  },

  'coral-atoll': {
    prep(s, t, aspect) {
      s.fish = Array.from({ length: 10 }, (_, k) => {
        const dir = k % 2 === 0 ? 1 : -1
        const spd = (0.08 + hash2(k, 3) * 0.06) * dir
        return {
          x: wrapPos(hash2(k, 1) * aspect + t * spd, aspect + 0.16) - 0.08,
          y: 0.22 + hash2(k, 7) * 0.48 + 0.025 * Math.sin(t * 2.1 + k * 1.4),
          dir,
          color: k % 3 === 0 ? 3 : 4
        }
      })
      s.corals = [
        { cx: 0.09 * aspect, h: 0.34, spread: 0.055 * aspect, c: 3 },
        { cx: 0.19 * aspect, h: 0.24, spread: 0.042 * aspect, c: 4 },
        { cx: 0.30 * aspect, h: 0.16, spread: 0.032 * aspect, c: 3 },
        { cx: 0.72 * aspect, h: 0.18, spread: 0.035 * aspect, c: 4 },
        { cx: 0.82 * aspect, h: 0.27, spread: 0.048 * aspect, c: 3 },
        { cx: 0.92 * aspect, h: 0.36, spread: 0.055 * aspect, c: 4 }
      ]
    },
    sample(x, y, t, aspect, s, out, col, row) {
      // Sunlit tropical reef rays from water surface
      if (y < 0.48) {
        const ray = Math.sin(x * 7.5 - y * 4.2 + t * 0.5) * 0.5 + 0.5
        if (ray > 0.72) {
          out.v = (1 - y / 0.48) * (ray - 0.72) * 1.45
          out.c = 1
        }
      }

      // Darting tropical fish schools
      for (let i = 0; i < s.fish.length; i++) {
        const f = s.fish[i]
        const dx = x - f.x
        const dy = y - f.y
        if (Math.abs(dx) < 0.024 && Math.abs(dy) < 0.014) {
          out.v = 0.94
          out.c = f.color
          out.g = dx * f.dir < -0.008 ? (f.dir > 0 ? 15 : 16) : 7
          return
        }
      }

      // Swaying branching coral towers rising from sandy reef bed
      const bedY = 0.87 + 0.022 * Math.sin(x * 3.8 + 0.7)
      for (let i = 0; i < s.corals.length; i++) {
        const cr = s.corals[i]
        if (y >= bedY || y < bedY - cr.h) continue
        const up = (bedY - y) / cr.h
        const sway = 0.010 * up * Math.sin(t * 1.3 + i * 1.9 + y * 5)
        const fork = Math.sin(up * 11 + i) * cr.spread * up
        const distStem = Math.abs(x - (cr.cx + sway))
        const distBranch = Math.abs(x - (cr.cx + sway + fork))
        if (distStem < 0.015 || (up > 0.25 && distBranch < 0.014)) {
          out.solid = true
          out.v = 0.84 + 0.14 * up
          out.c = up > 0.82 ? 4 : cr.c
          out.g = up > 0.88 ? 19 : 10
          return
        }
      }

      // Sandy seabed with turquoise ripple contours
      if (y >= bedY) {
        const ripple = Math.sin(x * 16 + t * 0.8 + y * 24) * 0.5 + 0.5
        out.solid = true
        out.v = 0.45 + ripple * 0.35
        out.c = ripple > 0.65 ? 1 : 0
        out.g = ripple > 0.6 ? 14 : 4
        return
      }

      // Rising buoyant reef bubbles
      const bCol = Math.floor(x * 22)
      if (hash2(bCol, 71) > 0.62) {
        const by = wrapPos(0.9 - y - t * (0.14 + hash2(bCol, 83) * 0.10) + hash2(bCol, 19), 0.88)
        if (by < 0.032) {
          out.v = (1 - by / 0.032) * 0.82
          out.c = 2
          out.g = 13
        }
      }
    }
  },

  'maelstrom-vortex': {
    sample(x, y, t, aspect, _s, out, col, row) {
      const cx = aspect * 0.5
      const cy = 0.50
      const dx = x - cx
      const dy = (y - cy) * 1.18
      const r = Math.hypot(dx, dy)
      const ang = Math.atan2(dy, dx)

      // Calm pitch-dark abyssal eye in the very center
      if (r < 0.075) return

      const swirl = Math.cos(ang * 4 - Math.log(r + 0.09) * 5.4 - t * 2.3)
      const foam = fbm3(r * 5.5 - t * 0.9, ang * 2.2 + t * 0.6)
      const rim = Math.exp(-Math.pow((r - 0.13) / 0.048, 2)) * 0.52
      const val = clamp01(rim + (0.42 + 0.58 * swirl) * Math.exp(-r * 0.85) * 0.72 + (foam - 0.35) * 0.42)

      if (val > 0.24) {
        out.v = val
        out.c = val > 0.80 ? 4 : val > 0.62 ? 3 : val > 0.42 ? 2 : 1
        const sparkle = hash2(col * 17 + Math.floor(t * 2), row * 29)
        if (val > 0.76 && sparkle > 0.82) {
          out.g = 18
        } else if (val > 0.50) {
          out.g = 14
        }
      }
    }
  },

  'volcanic-ember': {
    prep(s, t, aspect) {
      s.embers = Array.from({ length: 34 }, (_, k) => {
        const life = wrapPos(t * (0.20 + hash2(k, 5) * 0.18) + hash2(k, 11), 1.0)
        const baseX = aspect * (0.24 + hash2(k, 2) * 0.52)
        const drift = Math.sin(t * 2.6 + k * 2.1 + life * 7) * 0.045 * aspect
        return {
          x: baseX + drift,
          y: 0.86 - life * 0.84,
          life,
          hot: k % 3 === 0
        }
      })
    },
    sample(x, y, t, aspect, s, out) {
      const u = x / aspect
      // Rising turbulent volcanic embers
      for (let i = 0; i < s.embers.length; i++) {
        const e = s.embers[i]
        if (Math.hypot(x - e.x, y - e.y) < 0.015) {
          out.v = (1 - e.life * 0.45) * 0.98
          out.c = e.hot ? 4 : 3
          out.g = e.hot ? 18 : 20
          return
        }
      }

      // Twin caldera ridges framing molten crater center
      const centerDip = Math.exp(-Math.pow((u - 0.5) / 0.22, 2))
      const ridgeNoise = 0.04 * Math.sin(u * 19 + 0.8) + 0.025 * Math.cos(u * 41)
      const ridgeY = 0.44 + centerDip * 0.35 + ridgeNoise

      if (y >= ridgeY) {
        // Glowing magma pool inside the caldera dip
        if (y > 0.77 && Math.abs(u - 0.5) < 0.16) {
          const boil = valueNoise2(x * 14 + t * 1.4, y * 14 - t * 0.9)
          out.solid = true
          out.v = 0.74 + boil * 0.26
          out.c = boil > 0.62 ? 4 : boil > 0.35 ? 3 : 2
          out.g = boil > 0.68 ? 10 : 6
          return
        }
        // Basalt slopes with glowing fissures near ridge top
        const crack = valueNoise2(x * 18, y * 12)
        const isVein = y - ridgeY < 0.025 || (crack > 0.76 && y > 0.55)
        out.solid = true
        out.v = isVein ? 0.86 : 0.48
        out.c = isVein ? (crack > 0.84 ? 3 : 2) : 0
        out.g = isVein ? 9 : 3
        return
      }

      // Rising volcanic heat haze & ash plumes above crater
      const plume = fbm3(x * 2.8 + Math.sin(t * 0.5) * 0.2, y * 2.6 + t * 0.38)
      const inCol = Math.exp(-Math.pow((u - 0.5) / 0.26, 2))
      if (plume * inCol > 0.32) {
        out.v = clamp01((plume * inCol - 0.32) * 1.65)
        out.c = y > 0.55 ? 2 : 1
      }
    }
  },

  'autumn-torii': {
    prep(s, t, aspect) {
      s.leaves = Array.from({ length: 24 }, (_, k) => ({
        x: wrapPos(hash2(k, 1) * aspect + t * (0.045 + hash2(k, 3) * 0.03) + 0.03 * Math.sin(t * 1.7 + k), aspect + 0.14) - 0.07,
        y: wrapPos(hash2(k, 9) + t * (0.065 + hash2(k, 5) * 0.035), 0.72),
        c: k % 3 === 0 ? 4 : 3
      }))
    },
    sample(x, y, t, aspect, s, out, col, row) {
      const u = x / aspect
      const lakeY = 0.69

      // Drifting autumn maple leaves
      if (y < lakeY) {
        for (let i = 0; i < s.leaves.length; i++) {
          const lv = s.leaves[i]
          if (Math.hypot(x - lv.x, y - lv.y) < 0.015) {
            out.v = 0.94
            out.c = lv.c
            out.g = i % 2 === 0 ? 19 : 9
            return
          }
        }
      }

      // Japanese Torii gate on left shore (u in 0.11..0.29) + mirrored reflection in lake
      const toriiCx = 0.20
      const distTorii = Math.abs(u - toriiCx)
      const pillarOffset = 0.056
      const isReflection = y >= lakeY
      const wy = isReflection ? lakeY - (y - lakeY) * 0.92 : y
      const refWave = isReflection ? 0.004 * Math.sin(y * 95 - t * 3.1) : 0
      const wu = u + refWave
      const wDist = Math.abs(wu - toriiCx)

      if (wy >= 0.31 && wy < lakeY) {
        const kasagiCurve = 0.345 - Math.pow(wDist / 0.095, 2) * 0.025
        const inKasagi = wDist < 0.092 && Math.abs(wy - kasagiCurve) < 0.019
        const inNuki = wDist < 0.074 && Math.abs(wy - 0.425) < 0.014
        const inPost = wy >= 0.35 && (Math.abs(Math.abs(wu - toriiCx) - pillarOffset) < 0.011 || (wy >= kasagiCurve && wy < 0.425 && wDist < 0.009))
        if (inKasagi || inNuki || inPost) {
          if (!isReflection || Math.sin(y * 70 - t * 2.5) > -0.25) {
            out.solid = !isReflection
            out.v = isReflection ? 0.56 : 0.92
            out.c = inKasagi && wy < kasagiCurve ? 3 : 2
            out.g = inKasagi || inNuki ? 7 : 17
            return
          }
        }
      }

      // Right-hand twilight mountain + glowing stone lantern (u ~ 0.82)
      const hillY = 0.69 - 0.20 * Math.exp(-Math.pow((u - 0.88) / 0.16, 2))
      if (y < lakeY && y > hillY) {
        out.solid = true
        out.v = 0.45
        out.c = 0
        out.g = 2
        return
      }
      if (Math.hypot(x - 0.81 * aspect, y - 0.61) < 0.024) {
        out.solid = true
        out.v = 0.86 + 0.14 * Math.sin(t * 3.4)
        out.c = 4
        out.g = 10
        return
      }

      // Tranquil lake shimmer
      if (isReflection) {
        const rip = Math.sin(y * 85 - t * 2.4 + x * 6) * 0.5 + 0.5
        if (rip > 0.62) {
          out.v = (rip - 0.62) * 1.15
          out.c = distTorii < 0.10 ? 2 : 0
          out.g = 14
        }
        return
      }

      // Soft twilight stars in upper sky
      const star = hash2(col * 19 + 5, row * 29 + 11)
      if (y < 0.36 && star > 0.976) {
        out.v = 0.45 + 0.45 * Math.sin(t * 1.8 + star * 40)
        out.c = 4
        out.g = 20
      }
    }
  },

  'solar-eclipse': {
    sample(x, y, t, aspect, _s, out, col, row) {
      const cx = aspect * 0.5
      const cy = 0.45
      const dx = x - cx
      const dy = (y - cy) * 1.05
      const r = Math.hypot(dx, dy)
      const ang = Math.atan2(dy, dx)

      // Pitch-black lunar shadow core
      if (r < 0.155) return

      // Blazing solar rim / diamond-ring prominence
      if (r < 0.185) {
        const bead = 0.84 + 0.16 * Math.sin(ang * 5 - t * 1.6)
        out.solid = r < 0.172
        out.v = bead
        out.c = r < 0.172 ? 4 : 3
        out.g = r < 0.172 ? 12 : 18
        return
      }

      // Undulating coronal plasma rays
      const streamer = 0.5 + 0.5 * Math.sin(ang * 7 + t * 0.6 + fbm3(Math.cos(ang) * 2.5, Math.sin(ang) * 2.5) * 3.2)
      const corona = Math.exp(-(r - 0.16) * 4.4) * (0.45 + 0.65 * streamer)
      if (corona > 0.14) {
        out.v = clamp01(corona * 1.15)
        out.c = corona > 0.72 ? 4 : corona > 0.44 ? 3 : corona > 0.25 ? 2 : 1
        return
      }

      // Crisp deep-space starfield around eclipse
      const star = hash2(col * 29 + 3, row * 17 + 7)
      if (star > 0.968) {
        out.v = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + star * 55))
        out.c = star > 0.99 ? 4 : 0
        out.g = star > 0.99 ? 18 : 20
      }
    }
  },

  'cyber-circuit': {
    sample(x, y, t, aspect, _s, out, col, row) {
      // Grid-aligned silicon PCB traces & IC chip packages
      const gx = fract(x * 5.2)
      const gy = fract(y * 5.2)
      const cxCell = Math.floor(x * 5.2)
      const cyCell = Math.floor(y * 5.2)
      const cellId = hash2(cxCell + 11, cyCell + 37)

      // IC chip pads sitting on left & right wings
      const inChipZone = (x < aspect * 0.28 || x > aspect * 0.72) && cellId > 0.70
      if (inChipZone && gx > 0.22 && gx < 0.78 && gy > 0.22 && gy < 0.78) {
        const isEdge = gx < 0.30 || gx > 0.70 || gy < 0.30 || gy > 0.70
        out.solid = true
        out.v = isEdge ? 0.85 : 0.45
        out.c = isEdge ? 2 : 0
        out.g = isEdge ? 7 : 10
        return
      }

      // Orthogonal copper/cyan PCB traces
      const onHTrace = Math.abs(gy - 0.5) < 0.085 && cellId > 0.24
      const onVTrace = Math.abs(gx - 0.5) < 0.085 && cellId < 0.76
      if (onHTrace || onVTrace) {
        const isVia = onHTrace && onVTrace
        const pulseWave = Math.sin((onHTrace ? x : y) * 9.5 - t * (3.2 + (cxCell % 3) * 0.8) + cellId * 18)
        const isHot = pulseWave > 0.86
        out.v = isHot ? 0.98 : isVia ? 0.82 : 0.52
        out.c = isHot ? 4 : isVia ? 3 : 1
        out.g = isVia ? 13 : onHTrace ? 5 : 17
      }
    }
  },

  'bamboo-zen': {
    prep(s, t, aspect) {
      s.stalks = [
        { x: 0.045 * aspect, w: 0.012 * aspect, phase: 0.3, c: 2 },
        { x: 0.105 * aspect, w: 0.015 * aspect, phase: 1.4, c: 3 },
        { x: 0.175 * aspect, w: 0.011 * aspect, phase: 2.6, c: 1 },
        { x: 0.245 * aspect, w: 0.013 * aspect, phase: 0.9, c: 2 },
        { x: 0.755 * aspect, w: 0.013 * aspect, phase: 1.8, c: 2 },
        { x: 0.825 * aspect, w: 0.011 * aspect, phase: 3.1, c: 1 },
        { x: 0.895 * aspect, w: 0.015 * aspect, phase: 0.7, c: 3 },
        { x: 0.955 * aspect, w: 0.012 * aspect, phase: 2.2, c: 2 }
      ]
      s.motes = Array.from({ length: 18 }, (_, k) => ({
        x: wrapPos(hash2(k, 2) * aspect + t * 0.03 + 0.03 * Math.sin(t * 1.2 + k), aspect),
        y: wrapPos(hash2(k, 6) - t * 0.025, 0.95)
      }))
    },
    sample(x, y, t, _aspect, s, out) {
      // Drifting sunlit motes across washi paper
      for (let i = 0; i < s.motes.length; i++) {
        if (Math.hypot(x - s.motes[i].x, y - s.motes[i].y) < 0.013) {
          out.v = 0.85
          out.c = 4
          out.g = 20
          return
        }
      }

      // Segmented swaying bamboo stalks & sprouting leaves
      for (let i = 0; i < s.stalks.length; i++) {
        const st = s.stalks[i]
        const sway = (1 - y) * 0.018 * Math.sin(t * 0.9 + st.phase)
        const sx = st.x + sway
        const nodeSeg = fract(y * 7.5 + i * 0.37)
        const isNode = nodeSeg < 0.11

        if (Math.abs(x - sx) < st.w) {
          out.solid = true
          out.v = isNode ? 0.92 : 0.74
          out.c = isNode ? 3 : st.c
          out.g = isNode ? 7 : 17
          return
        }

        // Angled bamboo leaf sprays near culm nodes
        const leafBand = fract(y * 3.75 + i * 0.5)
        if (leafBand < 0.28) {
          const dx = x - sx
          const side = i % 2 === 0 ? 1 : -1
          if (dx * side > 0 && dx * side < 0.075 && Math.abs(leafBand - dx * side * 2.2) < 0.095) {
            out.v = 0.76
            out.c = 1
            out.g = side > 0 ? 16 : 15
            return
          }
        }
      }

      // Quiet morning mist band at bottom
      if (y > 0.88) {
        const m = valueNoise2(x * 6 + t * 0.18, y * 6)
        if (m > 0.5) {
          out.v = (y - 0.88) * 3.2 * m
          out.c = 0
        }
      }
    }
  },

  'sunlit-dunes': {
    sample(x, y, t, aspect, _s, out) {
      // Warm morning solar orb in upper sky
      const sunDist = Math.hypot(x - aspect * 0.80, y - 0.22)
      if (sunDist < 0.078) {
        out.solid = sunDist < 0.055
        out.v = 0.88 - sunDist * 2.5
        out.c = sunDist < 0.055 ? 3 : 1
        out.g = sunDist < 0.055 ? 10 : 18
        return
      }

      // Five sweeping layered desert dune ridges
      for (let d = 0; d < 5; d++) {
        const base = 0.45 + d * 0.105
        const ridge = base + 0.055 * Math.sin(x * (2.1 + d * 0.35) + d * 1.9 + t * (0.04 + d * 0.01)) + 0.02 * Math.cos(x * 4.7 - d)
        if (y >= ridge) {
          const depth = y - ridge
          const onCrest = depth < 0.022
          const ripple = Math.sin(x * 18 + y * 36 - t * 0.9) * 0.5 + 0.5
          out.solid = onCrest || d % 2 === 1
          out.v = onCrest ? 0.92 : 0.42 + ripple * 0.30
          out.c = onCrest ? 4 : d >= 3 ? 2 : d >= 1 ? 1 : 0
          out.g = onCrest ? 7 : ripple > 0.65 ? 14 : 3
          return
        }
      }

      // Gentle drifting golden desert breeze grains
      const breeze = valueNoise2(x * 11 - t * 0.9, y * 16)
      if (y < 0.46 && breeze > 0.78) {
        out.v = (breeze - 0.78) * 2.1
        out.c = 0
        out.g = 20
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Offscreen Glyph Atlas + Layered ASCII Canvas Engine
// ---------------------------------------------------------------------------

function createAsciiEngine() {
  const atlases = new Map()
  const backdrops = new Map()
  const MAX_CACHE = 24
  const stateByCtx = new WeakMap()

  function getAtlas(theme, glyphKey, cellW, cellH) {
    const key = `${theme.id}|${glyphKey}|${cellW}|${cellH}`
    const cached = atlases.get(key)
    if (cached) return cached
    if (atlases.size >= MAX_CACHE) atlases.delete(atlases.keys().next().value)

    const ramp = GLYPH_RAMPS[glyphKey] || GLYPH_RAMPS.ascii
    const chars = ramp.density + ramp.accents.join('')
    const canvas = document.createElement('canvas')
    canvas.width = chars.length * cellW
    canvas.height = theme.palette.length * cellH
    const g = canvas.getContext('2d')
    g.font = `${Math.max(4, Math.round(cellH * 0.74))}px Consolas, "Cascadia Mono", ui-monospace, monospace`
    g.textAlign = 'center'
    g.textBaseline = 'middle'

    for (let row = 0; row < theme.palette.length; row++) {
      g.fillStyle = theme.palette[row]
      for (let col = 1; col < chars.length; col++) {
        g.fillText(chars[col], col * cellW + cellW * 0.5, row * cellH + cellH * 0.54)
      }
    }
    const entry = { canvas, densityLen: ramp.density.length, maxIndex: chars.length - 1 }
    atlases.set(key, entry)
    return entry
  }

  function getBackdrop(theme, width, height, dpr, cellCssW, cellCssH) {
    const key = `${theme.id}|${width}|${height}|${dpr}|${cellCssW}|${cellCssH}`
    const cached = backdrops.get(key)
    if (cached) return cached
    if (backdrops.size >= MAX_CACHE) backdrops.delete(backdrops.keys().next().value)

    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.ceil(width * dpr))
    canvas.height = Math.max(1, Math.ceil(height * dpr))
    const g = canvas.getContext('2d')
    g.scale(dpr, dpr)

    const skyGrad = g.createLinearGradient(0, 0, 0, height)
    skyGrad.addColorStop(0, theme.sky)
    skyGrad.addColorStop(0.55, theme.horizon)
    skyGrad.addColorStop(1, theme.abyss)
    g.fillStyle = skyGrad
    g.fillRect(0, 0, width, height)

    // Side soft edge beams
    const beamAlpha = theme.light ? 0.24 : 0.14
    for (const [bx, bw] of [[-width * 0.08, width * 0.26], [width * 0.82, width * 0.26]]) {
      const grad = g.createLinearGradient(bx, 0, bx + bw, 0)
      grad.addColorStop(0, `${theme.beam}00`)
      grad.addColorStop(0.5, `${theme.beam}${Math.round(beamAlpha * 255).toString(16).padStart(2, '0')}`)
      grad.addColorStop(1, `${theme.beam}00`)
      g.fillStyle = grad
      g.fillRect(bx, 0, bw, height)
    }

    // Subtle hairline character matrix framing
    if (cellCssH >= 8) {
      g.strokeStyle = theme.light ? 'rgba(255,255,255,0.45)' : theme.beam
      g.lineWidth = 1 / dpr
      for (let x = 0; x < width; x += cellCssW) {
        const edgeRatio = Math.min(1, Math.abs(x - width * 0.5) / (width * 0.5))
        g.globalAlpha = 0.018 + 0.036 * edgeRatio * edgeRatio
        g.beginPath()
        g.moveTo(x, 0)
        g.lineTo(x, height)
        g.stroke()
      }
      g.globalAlpha = 0.016
      for (let y = 0; y < height; y += cellCssH) {
        g.beginPath()
        g.moveTo(0, y)
        g.lineTo(width, y)
        g.stroke()
      }
      g.globalAlpha = 1
    }

    backdrops.set(key, canvas)
    return canvas
  }

  function render(ctx, width, height, theme, seconds, strength = 0.88, calmRect = null, opts = {}) {
    if (!(width > 0 && height > 0)) return
    const renderer = SCENE_RENDERERS[theme.id] || SCENE_RENDERERS[DEFAULT_THEME_ID]
    const glyphKey = opts.glyphs && GLYPH_RAMPS[opts.glyphs] ? opts.glyphs : 'ascii'
    const scaleCfg = SCALES.find((s) => s.id === opts.scale) || SCALES[1]
    const dpr = ctx.getTransform().a || 1
    const basePx = height > 220 ? scaleCfg.cellPx : Math.max(4, height / 20)
    const cellH = Math.max(3, Math.round(basePx * dpr))
    const cellW = Math.max(2, Math.round(basePx * 0.66 * dpr))
    const cssW = cellW / dpr
    const cssH = cellH / dpr
    const cols = Math.ceil(width / cssW)
    const rows = Math.ceil(height / cssH)
    const aspect = width / height
    const halfAspect = aspect * 0.5

    let st = stateByCtx.get(ctx)
    if (!st) {
      st = { sceneData: {} }
      stateByCtx.set(ctx, st)
    }

    const geomKey = `${width}|${height}|${dpr}|${theme.id}|${glyphKey}|${cellW}|${cellH}`
    if (st.geomKey !== geomKey) {
      st.geomKey = geomKey
      st.backdrop = getBackdrop(theme, width, height, dpr, cssW, cssH)
      st.atlas = getAtlas(theme, glyphKey, cellW, cellH)
      st.layer = st.layer || document.createElement('canvas')
      st.layer.width = cols * cellW
      st.layer.height = rows * cellH
      st.lg = st.layer.getContext('2d')
      st.lg.imageSmoothingEnabled = false
      st.sceneData = {}
      st.xs = new Float64Array(cols)
      st.ys = new Float64Array(rows)
      for (let c = 0; c < cols; c++) st.xs[c] = (c + 0.5) * cssW / height
      for (let r = 0; r < rows; r++) st.ys[r] = (r + 0.5) * cssH / height
    }

    const { lg, atlas, xs, ys, sceneData } = st
    const energy = opts.energy || 0
    const pulse = opts.pulse || 0
    const useMask = Boolean(opts.mask)
    const glowGain = 1 + 0.34 * energy
    const cl = calmRect && calmRect.r > calmRect.l ? calmRect.l / height : halfAspect - aspect * 0.24
    const cr = calmRect && calmRect.r > calmRect.l ? calmRect.r / height : halfAspect + aspect * 0.24
    const topFade = height > 220 ? 40 / height : 0

    if (renderer.prep) renderer.prep(sceneData, seconds, aspect)
    lg.clearRect(0, 0, st.layer.width, st.layer.height)

    // Completion sonar ring expanding upward from bottom center when an agent finishes
    const rx = (cl + cr) * 0.5
    const ry = 0.92
    const pulseRadius = (1 - pulse * pulse) * Math.hypot(Math.max(rx, aspect - rx), ry) * 1.05
    const out = { v: 0, c: 0, g: -1, solid: false }
    let lastAlpha = -1

    for (let r = 0; r < rows; r++) {
      const y = ys[r]
      const topMask = topFade > 0 ? smoothstep(0, 0.036, y - topFade) : 1
      if (topMask <= 0.02) continue
      const dyPx = r * cellH

      for (let c = 0; c < cols; c++) {
        const x = xs[c]
        out.v = 0
        out.c = 0
        out.g = -1
        out.solid = false
        renderer.sample(x, y, seconds, aspect, sceneData, out, c, r)

        if (pulse > 0 && !out.solid) {
          const pd = Math.hypot(x - rx, y - ry)
          const ring = Math.max(
            1 - Math.abs(pd - pulseRadius) / 0.075,
            0.55 * (1 - Math.abs(pd - pulseRadius * 0.72) / 0.075)
          )
          if (ring > 0) {
            const pv = ring * (0.45 + 0.75 * pulse)
            if (pv > out.v) {
              out.v = pv
              out.c = Math.min(theme.palette.length - 1, 3)
              out.g = -1
            }
          }
        }

        let calmFactor = 1
        if (useMask && x > cl - 0.04 && x < cr + 0.04) {
          const outsideDist = Math.max(cl - x, x - cr)
          calmFactor = 0.22 + 0.78 * smoothstep(-0.08, 0.05, outsideDist)
        }

        const val = clamp01(out.v * glowGain * topMask * calmFactor)
        if (val < 0.055) continue

        const glyphIdx =
          out.g >= 0
            ? Math.min(atlas.maxIndex, out.g)
            : 1 + Math.min(atlas.densityLen - 2, Math.floor(val * (atlas.densityLen - 1)))
        const palIdx = Math.max(0, Math.min(theme.palette.length - 1, out.c))
        const dxPx = c * cellW

        if (out.solid) {
          lg.globalAlpha = clamp01((theme.light ? 0.28 : 0.34) * calmFactor * topMask)
          lg.fillStyle = theme.palette[palIdx]
          lg.fillRect(dxPx, dyPx, cellW, cellH)
          lastAlpha = -1
        }

        const charAlpha = out.solid ? 0.92 : clamp01(0.28 + val * 0.72)
        if (Math.abs(charAlpha - lastAlpha) > 0.04) {
          lg.globalAlpha = charAlpha
          lastAlpha = charAlpha
        }
        lg.drawImage(atlas.canvas, glyphIdx * cellW, palIdx * cellH, cellW, cellH, dxPx, dyPx, cellW, cellH)
      }
    }

    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.imageSmoothingEnabled = false
    ctx.globalAlpha = 1
    ctx.drawImage(st.backdrop, 0, 0)
    ctx.globalAlpha = strength
    ctx.drawImage(st.layer, 0, 0)
    ctx.restore()
  }

  function clearCache() {
    atlases.clear()
    backdrops.clear()
  }

  return { render, clearCache }
}

const asciiEngine = createAsciiEngine()

// ---------------------------------------------------------------------------
// Adaptive Glass UI Theme Generator (Dark & Light Cohesive Tokens)
// ---------------------------------------------------------------------------

function buildThemeVarsCss(t) {
  const isLight = Boolean(t.light)
  const sky = parseHexRgb(t.sky)
  const abyss = parseHexRgb(t.abyss)
  const beam = parseHexRgb(t.beam)
  const chrome = parseHexRgb(t.chrome)
  const panel = parseHexRgb(t.panel)
  const card = parseHexRgb(t.card)
  const fg = parseHexRgb(t.fg)
  const muted = parseHexRgb(t.muted)
  const border = parseHexRgb(t.border)
  const accent = parseHexRgb(t.accent)
  const white = [255, 255, 255]
  const black = [0, 0, 0]

  const stageBg = mixRgb(chrome, abyss, 0.25)
  const railTop = rgbaCss(mixRgb(chrome, white, isLight ? 0.14 : 0.05), isLight ? 0.68 : 0.56)
  const railBot = rgbaCss(mixRgb(panel, black, isLight ? 0.02 : 0.08), isLight ? 0.76 : 0.64)
  const userBase = mixRgb(card, accent, isLight ? 0.14 : 0.18)
  const compBase = mixRgb(panel, card, 0.38)
  const focusBase = mixRgb(compBase, accent, 0.06)
  const ctaInk = relativeLuma(accent) > 0.36 ? '#0a0f17' : '#f8fafc'

  const aurora = [
    `radial-gradient(circle at 22% 28%, ${rgbaCss(beam, isLight ? 0.30 : 0.30)} 0 150px, ${rgbaCss(beam, 0.08)} 215px, transparent 260px)`,
    `radial-gradient(circle at 76% 62%, ${rgbaCss(accent, isLight ? 0.26 : 0.24)} 0 180px, ${rgbaCss(accent, 0.07)} 245px, transparent 300px)`,
    `radial-gradient(52% 44% at 16% 6%, ${rgbaCss(beam, isLight ? 0.28 : 0.36)}, transparent 72%)`,
    `radial-gradient(50% 42% at 84% 16%, ${rgbaCss(accent, isLight ? 0.26 : 0.32)}, transparent 74%)`
  ].join(', ')

  return `
html:root[${THEME_ATTR}],
html:root.dark[data-shell="portal"][${THEME_ATTR}],
html:root:not(.dark)[data-shell="portal"][${THEME_ATTR}],
html:root[data-shell="portal"][${THEME_ATTR}][data-artwork-dark],
html:root[data-shell="portal"][${THEME_ATTR}][data-artwork-light] {
  color-scheme: ${isLight ? 'light' : 'dark'};
  --ag-bg: ${t.sky};
  --ag-stage-hex: ${t.chrome};
  --ag-base: ${t.fg};
  --ag-text-2: ${rgbaCss(isLight ? muted : white, isLight ? 0.92 : 0.76)};
  --ag-text-3: ${rgbaCss(isLight ? muted : white, isLight ? 0.72 : 0.56)};
  --ag-text-4: ${rgbaCss(isLight ? muted : white, isLight ? 0.54 : 0.44)};
  --ag-accent: ${t.accent};
  --ag-primary: ${t.accent};
  --ag-cta-ink: ${ctaInk};
  --ag-selection: ${rgbaCss(accent, isLight ? 0.24 : 0.30)};
  --ag-selection-ink: ${isLight ? t.fg : '#ffffff'};
  --ag-field-stroke: ${rgbaCss(accent, isLight ? 0.56 : 0.46)};
  --ag-stage-bg: ${rgbaCss(stageBg, 0.14)};
  --ag-viewport-bg: ${rgbaCss(mixRgb(sky, chrome, 0.45), isLight ? 0.10 : 0.14)};
  --ag-card-bg: ${rgbaCss(card, isLight ? 0.76 : 0.54)};
  --ag-card-sheen: linear-gradient(162deg, ${rgbaCss(white, isLight ? 0.45 : 0.11)} 0%, ${rgbaCss(white, isLight ? 0.16 : 0.03)} 34%, transparent 64%, ${rgbaCss(accent, 0.06)} 100%);
  --ag-user-bg: ${rgbaCss(userBase, isLight ? 0.76 : 0.50)};
  --ag-user-sheen: linear-gradient(164deg, ${rgbaCss(isLight ? white : accent, isLight ? 0.52 : 0.15)} 0%, ${rgbaCss(accent, 0.05)} 50%, transparent 100%);
  --ag-user-border: ${rgbaCss(isLight ? border : accent, isLight ? 0.54 : 0.24)};
  --ag-user-top: ${rgbaCss(isLight ? white : accent, isLight ? 0.76 : 0.36)};
  --ag-user-hover: ${rgbaCss(accent, isLight ? 0.66 : 0.42)};
  --ag-composer-bg: ${rgbaCss(compBase, isLight ? 0.94 : 0.93)};
  --ag-composer-focus: ${rgbaCss(focusBase, isLight ? 0.98 : 0.95)};
  --ag-status-bg: ${rgbaCss(chrome, 0.92)};
  --ag-jump-bg: ${rgbaCss(card, isLight ? 0.92 : 0.88)};
  --ag-pane-bg: ${rgbaCss(panel, isLight ? 0.78 : 0.68)};
  --ag-rail-bg: linear-gradient(180deg, ${railTop}, ${railBot});
  --ag-edge: ${rgbaCss(isLight ? border : white, isLight ? 0.52 : 0.13)};
  --ag-edge-top: ${rgbaCss(white, isLight ? 0.80 : 0.32)};
  --ag-edge-soft: ${rgbaCss(isLight ? border : white, isLight ? 0.38 : 0.11)};
  --ag-shadow-shell: ${isLight ? '0 18px 46px -22px rgba(15, 23, 42, .20), 0 2px 10px -4px rgba(15, 23, 42, .10)' : '0 22px 60px -26px rgba(0, 0, 0, .90), 0 2px 12px -6px rgba(0, 0, 0, .70)'};
  --ag-shadow-card: ${isLight ? '0 10px 28px -18px rgba(15, 23, 42, .18)' : '0 14px 34px -24px rgba(0, 0, 0, .90), inset 0 1px 0 rgba(255, 255, 255, .12)'};
  --ag-shadow-comp: ${isLight ? '0 18px 42px -18px rgba(15, 23, 42, .22), 0 4px 12px -6px rgba(15, 23, 42, .10), inset 0 1px 0 rgba(255, 255, 255, .85)' : '0 24px 54px -18px rgba(0, 0, 0, .92), 0 6px 18px -6px rgba(0, 0, 0, .65), inset 0 1px 0 rgba(255, 255, 255, .28), inset 0 -1px 0 rgba(0, 0, 0, .35)'};
  --ag-scroll-thumb: ${rgbaCss(fg, isLight ? 0.22 : 0.18)};
  --ag-scroll-hover: ${rgbaCss(fg, isLight ? 0.36 : 0.30)};
  --ag-code-bg: ${rgbaCss(fg, isLight ? 0.06 : 0.08)};
  --ag-code-fg: ${rgbaCss(fg, 0.90)};
  --ag-chrome-hex: ${t.chrome};
  --ag-panel-hex: ${t.panel};
  --ag-card-hex: ${t.card};
  --ag-aurora: ${aurora};
}
`
}

const PLUGIN_CSS = `
#${CANVAS_ID} {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
  display: block;
}
.hermes-ag-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: var(--ui-text-secondary);
}
.hermes-ag-chip[data-busy="true"] {
  color: var(--ui-accent, #78e8ff);
}
.hermes-ag-popover {
  width: 304px;
  max-width: calc(100vw - 24px);
}
.hermes-ag-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 8px;
  border-bottom: 1px solid var(--ui-stroke-hairline, rgba(255, 255, 255, .10));
}
.hermes-ag-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-text-primary);
}
.hermes-ag-sub {
  font-size: 10.5px;
  color: var(--ui-text-tertiary);
}
.hermes-ag-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.hermes-ag-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 2px 2px;
}
.hermes-ag-label {
  font-size: 11px;
  color: var(--ui-text-secondary);
}
.hermes-ag-gallery-trigger-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 2px 4px;
}
.hermes-ag-btn-grow {
  flex: 1;
  justify-content: space-between;
}
.hermes-ag-gallery-shell {
  width: min(820px, 94vw);
  max-width: 94vw;
  max-height: 86vh;
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.hermes-ag-gallery-body {
  display: flex !important;
  flex-direction: column;
  gap: 10px;
  padding: 16px 18px 14px !important;
  min-height: 0;
  height: min(680px, 84vh);
  overflow: hidden !important;
}
.hermes-ag-gallery-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-right: 28px;
}
.hermes-ag-gallery-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.hermes-ag-gallery-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.hermes-ag-gallery-controls > .hermes-ag-search-wrap {
  flex: 1;
  min-width: 180px;
}
.hermes-ag-gallery-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding-right: 4px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.hermes-ag-sec-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 4px;
  background: transparent;
  border: 0;
  color: var(--ui-text-secondary);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  cursor: pointer;
}
.hermes-ag-sec-head:hover {
  color: var(--ui-text-primary);
}
.hermes-ag-sec-line {
  flex: 1;
  height: 1px;
  background: var(--ui-stroke-hairline, rgba(128, 128, 128, 0.22));
}
.hermes-ag-sec-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  gap: 10px;
  padding-bottom: 6px;
}
.hermes-ag-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px;
  border-radius: 10px;
  border: 1px solid var(--ui-stroke-secondary, rgba(128, 128, 128, 0.22));
  background: color-mix(in srgb, var(--ui-bg-elevated, #1a1d24) 72%, transparent);
  color: var(--ui-text-primary);
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, transform 140ms ease;
}
.hermes-ag-card:hover {
  border-color: var(--ui-accent, #78e8ff);
  transform: translateY(-1px);
}
.hermes-ag-card[data-active="true"] {
  border-color: var(--ui-accent, #78e8ff);
  box-shadow: 0 0 0 1px var(--ui-accent, #78e8ff);
}
.hermes-ag-preview-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 6px;
  overflow: hidden;
  background: #070b12;
}
.hermes-ag-preview-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.hermes-ag-fav-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(8, 12, 18, 0.62);
  color: rgba(255, 255, 255, 0.82);
  cursor: pointer;
  opacity: 0;
  transition: opacity 120ms ease, color 120ms ease;
}
.hermes-ag-card:hover .hermes-ag-fav-btn,
.hermes-ag-fav-btn[data-fav="true"],
.hermes-ag-card:focus-within .hermes-ag-fav-btn {
  opacity: 1;
}
.hermes-ag-fav-btn[data-fav="true"] {
  color: #ffd15c;
  border-color: rgba(255, 209, 92, 0.55);
}
.hermes-ag-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.hermes-ag-card-name {
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hermes-ag-card-kind {
  font-size: 9.5px;
  color: var(--ui-text-tertiary);
  flex-shrink: 0;
}
.hermes-ag-gallery-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding-top: 8px;
  border-top: 1px solid var(--ui-stroke-hairline, rgba(128, 128, 128, 0.2));
  font-size: 11px;
  color: var(--ui-text-secondary);
}
.hermes-ag-footer-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.hermes-ag-inline-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  cursor: pointer;
  user-select: none;
}
.hermes-ag-appearance-preview {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--ui-stroke-secondary, rgba(128, 128, 128, 0.22));
  background: color-mix(in srgb, var(--ui-bg-elevated, #1a1d24) 64%, transparent);
  margin-bottom: 8px;
}
.hermes-ag-appearance-thumb {
  width: 112px;
  height: 63px;
  border-radius: 6px;
  flex-shrink: 0;
  overflow: hidden;
  border: 1px solid var(--ui-stroke-hairline, rgba(128, 128, 128, 0.2));
}
.hermes-ag-empty {
  padding: 28px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--ui-text-tertiary);
}
`

const GLASS_THEME_CSS = `
html:root[${THEME_ATTR}],
html:root.dark[data-shell="portal"][${THEME_ATTR}],
html:root:not(.dark)[data-shell="portal"][${THEME_ATTR}],
html:root[data-shell="portal"][${THEME_ATTR}][data-artwork-dark],
html:root[data-shell="portal"][${THEME_ATTR}][data-artwork-light] {
  --gl-base: var(--ag-stage-hex);
  --gl-accent: var(--ag-accent);
  --gl-edge-soft: var(--ag-edge-soft);
  --gl-shadow: var(--ag-shadow-shell);

  --theme-background-seed: var(--ag-stage-hex);
  --theme-foreground: var(--ag-base);
  --theme-primary: var(--ag-primary);
  --ui-base: var(--ag-base);
  --ui-accent: var(--ag-accent);
  --ui-accent-secondary: var(--ag-primary);
  --ui-bg-chrome: var(--ag-chrome-hex);
  --ui-bg-sidebar: var(--ag-chrome-hex);
  --ui-bg-editor: var(--ag-panel-hex);
  --ui-bg-elevated: var(--ag-card-hex);
  --ui-bg-tertiary: var(--ag-card-hex);
  --ui-bg-control: var(--ag-card-hex);
  --ui-chat-bubble-background: var(--ag-panel-hex);
  --ui-chat-bubble-opaque-background: var(--ag-panel-hex);
  --ui-text-primary: var(--ag-base);
  --ui-text-secondary: var(--ag-text-2);
  --ui-text-tertiary: var(--ag-text-3);
  --ui-text-quaternary: var(--ag-text-4);
  --dt-background: var(--ag-chrome-hex);
  --dt-foreground: var(--ag-base);
  --dt-card: var(--ag-card-hex);
  --dt-card-foreground: var(--ag-base);
  --dt-popover: var(--ag-panel-hex);
  --dt-popover-foreground: var(--ag-base);
  --dt-accent-foreground: var(--ag-base);
  --dt-secondary-foreground: var(--ag-text-2);
  --dt-muted-foreground: var(--ag-text-3);
  --dt-primary: var(--ag-primary);
  --dt-primary-foreground: var(--ag-cta-ink);
  --dt-primary-solid: var(--ag-primary);
  --dt-primary-solid-foreground: var(--ag-cta-ink);
  --dt-border: var(--ag-edge);
  --ui-stroke-primary: var(--ag-edge);
  --ui-stroke-secondary: var(--ag-edge-soft);
  --ui-stroke-tertiary: var(--ag-edge-soft);
  --ui-stroke-hairline: var(--ag-edge-soft);
  --ui-inline-code-background: var(--ag-code-bg);
  --ui-inline-code-foreground: var(--ag-code-fg);
  --sidebar-foreground: var(--ag-base);
  --foreground: var(--ag-base);
  --ui-chat-surface-background: transparent;
  --ui-editor-surface-background: transparent;
  --ui-sidebar-surface-background: transparent;
  --portal-surface-tint: transparent;
  --artwork-image: linear-gradient(transparent);
  --artwork-panel-noise: linear-gradient(transparent);
  --artwork-stage-noise: linear-gradient(transparent);
  --artwork-over: linear-gradient(transparent);
  --portal-surface-canvas: var(--ag-stage-hex);
  --portal-skin-window: var(--ag-stage-hex);
  --portal-surface-stage-veil: var(--ag-stage-bg);
  --portal-surface-stage-veil-conversation: var(--ag-stage-bg);
  --artwork-veil: var(--ag-stage-bg);
  --portal-sidebar-background: var(--ag-pane-bg);
  --portal-page-sidebar-background: var(--ag-pane-bg);
  --portal-composer-fill: var(--ag-panel-hex);
  --portal-composer-cta-fill: var(--ag-primary);
  --portal-composer-cta-ink: var(--ag-cta-ink);
  --portal-radius-composer: 18px;
  --portal-text-brand: var(--ag-accent);
  --portal-surface-brand: var(--ag-accent);
  --portal-text-primary: var(--ag-base);
  --portal-text-secondary: var(--ag-text-2);
  --portal-text-tertiary: var(--ag-text-3);
  --portal-text-quaternary: var(--ag-text-4);
  --portal-stroke-hairline: var(--ag-edge-soft);
  --portal-stroke-control: var(--ag-edge);
  --portal-stroke-field: var(--ag-field-stroke);
}

html[${THEME_ATTR}] ::selection {
  background: var(--ag-selection);
  color: var(--ag-selection-ink);
}

html[${THEME_ATTR}] body,
html:root[data-shell="portal"][${THEME_ATTR}] body,
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] body {
  background-color: var(--ag-bg) !important;
  background-image: none !important;
  color: var(--ag-base) !important;
}

html[${THEME_ATTR}] body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: var(--ag-aurora);
  filter: saturate(130%);
}
html[${THEME_ATTR}][${ATTR}="on"] body::before {
  opacity: .56;
}

/* Portal shell & Window Glass scope="sidebar" curtains */
html:root[data-shell="portal"][${THEME_ATTR}] [data-contrib-shell],
html:root[data-shell="portal"][data-hermes-glass][${THEME_ATTR}] [data-contrib-shell] {
  background: transparent !important;
  background-color: transparent !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-tree-group]:not([data-pane-host], [data-composer-owner], [data-zone-pane="files"], [data-zone-pane="review"], [data-zone-pane^="preview-tile"]),
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] :is([data-tree-group]:not([data-pane-host], [data-composer-owner], [data-zone-pane="sessions"], [data-zone-pane="files"], [data-zone-pane="review"], [data-zone-pane^="preview-tile"]), [data-tree-group][data-zone-pane="workspace"]) {
  background: var(--ag-stage-bg) !important;
  background-color: var(--ag-stage-bg) !important;
  backface-visibility: visible !important;
  isolation: auto !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-tree-group]::after,
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] [data-tree-group]::after,
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] [data-overlay-surface][data-page-surface]::after {
  display: none !important;
  content: none !important;
  background: none !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-tree-group] > [data-panel-header],
html:root[data-shell="portal"][${THEME_ATTR}] [data-pane-host],
html:root[data-shell="portal"][${THEME_ATTR}] [data-chat-surface],
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="composer-bounds"],
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="composer-bounds"] > div:has(> [data-slot="aui_thread-viewport"]) {
  background: transparent !important;
  background-color: transparent !important;
  isolation: auto !important;
  contain: layout !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-tree-group]:not([data-pane-host], [data-composer-owner]):is([data-zone-pane="files"], [data-zone-pane="review"], [data-zone-pane^="preview-tile"]),
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] [data-tree-group]:not([data-pane-host], [data-composer-owner]):is([data-zone-pane="files"], [data-zone-pane="review"], [data-zone-pane^="preview-tile"]),
html:root[data-shell="portal"][${THEME_ATTR}] [data-overlay-surface][data-page-surface],
html:root[data-shell="portal"][data-hermes-glass][data-hermes-glass-scope="sidebar"][${THEME_ATTR}] [data-overlay-surface][data-page-surface],
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="page-toolbar"] {
  background: var(--ag-pane-bg) !important;
  backdrop-filter: blur(24px) saturate(145%);
  -webkit-backdrop-filter: blur(24px) saturate(145%);
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="layout-tree"] {
  border: 1px solid var(--ag-edge) !important;
  border-top-color: var(--ag-edge-top) !important;
  border-radius: 18px !important;
  box-shadow: var(--gl-shadow), inset 0 1px 0 var(--ag-edge-soft);
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="global-nav"] {
  background: var(--ag-rail-bg) !important;
  backdrop-filter: blur(28px) saturate(140%);
  -webkit-backdrop-filter: blur(28px) saturate(140%);
  border-right: 1px solid var(--ag-edge-soft);
}

/* Thread viewport */
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] {
  position: relative;
  isolation: isolate;
  border-radius: 18px;
  background-color: var(--ag-viewport-bg);
  color: var(--ag-base);
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-chat-surface] [data-slot="aui_thread-viewport"] {
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  background-color: var(--ag-viewport-bg) !important;
  background-image: none !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="aui_thread-viewport"]::after {
  display: none !important;
  content: none !important;
}
/* Disabling backdrop-filter over the active 20 fps canvas eliminates Chromium compositor strobe above the composer. */
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="aui_thread-viewport"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-chat-surface] [data-slot="aui_thread-viewport"] {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  background-color: var(--ag-viewport-bg) !important;
  background-image: none !important;
}
html[${THEME_ATTR}] [data-slot="aui_thread-content"] {
  position: relative;
  z-index: 1;
  padding-left: 22px;
  padding-right: 22px;
  padding-bottom: 18px;
}
html[${THEME_ATTR}] [data-slot="aui_thread-content"] > * { margin-left: 0; margin-right: 0; }
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] small,
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] time { letter-spacing: .012em; color: var(--ag-text-2); }
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] ::-webkit-scrollbar { width: 10px; }
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] ::-webkit-scrollbar-thumb {
  background: var(--ag-scroll-thumb);
  border-radius: 8px;
  border: 3px solid transparent;
  background-clip: content-box;
}
html[${THEME_ATTR}] [data-slot="aui_thread-viewport"] ::-webkit-scrollbar-thumb:hover {
  background: var(--ag-scroll-hover);
  background-clip: content-box;
}

/* Message cards & rounded user bubble */
html[${THEME_ATTR}] [data-slot="aui_assistant-message-root"] {
  border-radius: 14px;
  padding: 14px 18px;
  background-color: var(--ag-card-bg);
  background-image: var(--ag-card-sheen);
  border: 1px solid var(--ag-edge);
  border-top-color: var(--ag-edge-top);
  box-shadow: var(--ag-shadow-card);
  color: var(--ag-base);
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="aui_user-bubble-actions"] {
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] .composer-human-message {
  border-radius: 12px !important;
  padding: 7px 12px;
  background-color: var(--ag-user-bg) !important;
  background-image: var(--ag-user-sheen) !important;
  border: 1px solid var(--ag-user-border) !important;
  border-top-color: var(--ag-user-top) !important;
  box-shadow: var(--ag-shadow-card);
  color: var(--ag-base) !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] .composer-human-message:hover {
  border-color: var(--ag-user-hover) !important;
}

/* Composer dock & glass composer surface */
html[${THEME_ATTR}] [data-slot="composer-rich-input"] {
  caret-color: var(--ag-accent);
  color: var(--ag-base) !important;
}
html[${THEME_ATTR}] [data-slot="composer-root"],
html[${THEME_ATTR}] [data-slot="composer-dock"],
html[${THEME_ATTR}] [data-slot="composer-shell"],
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="composer-dock"][data-redesigned-composer]:not([data-popped-out]),
html:root[data-shell="portal"][${THEME_ATTR}] [data-portal-composer] .portal-composer-shell {
  background: transparent !important;
  isolation: isolate;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="composer-dock"][data-redesigned-composer]:not([data-popped-out])::before,
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="composer-backdrop-fade"],
html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="aui_sticky-prompt-edge"],
html:root[data-shell="portal"][${THEME_ATTR}] .portal-composer-edge {
  display: none !important;
  background: none !important;
  background-color: transparent !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] .portal-composer-edge + [aria-hidden] {
  bottom: 0 !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"]:has(> .portal-composer-edge) {
  padding-bottom: 9px;
}

html[${THEME_ATTR}] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"] {
  --composer-fill: transparent;
  --dt-composer-ring: var(--ag-field-stroke);
  position: relative;
  border-radius: 18px !important;
  background-color: var(--ag-composer-bg) !important;
  background-image: var(--ag-card-sheen) !important;
  border: 1px solid var(--ag-edge) !important;
  border-top-color: var(--ag-edge-top) !important;
  box-shadow: var(--ag-shadow-comp) !important;
  color: var(--ag-base) !important;
}
html[${THEME_ATTR}] [data-slot="composer-surface"] > div[aria-hidden],
html:root[data-shell="portal"][${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-surface"] > div[aria-hidden] {
  background: transparent !important;
}
html[${THEME_ATTR}] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"][${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"][${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"]:focus-within {
  --composer-fill: transparent;
  background-color: var(--ag-composer-focus) !important;
  border-color: var(--ag-field-stroke) !important;
  border-top-color: var(--ag-user-top) !important;
}
html[${THEME_ATTR}] *:has(> [data-slot="composer-rich-input"]) {
  position: relative;
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border: 0 !important;
  box-shadow: none !important;
}

/* Status drawer */
html:root[data-shell="portal"][${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-status-stack"] > div,
html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-status-stack"] > div {
  background-color: var(--ag-status-bg) !important;
  background-image: var(--ag-card-sheen) !important;
  border: 1px solid var(--ag-edge) !important;
  border-top-color: var(--ag-edge-top) !important;
  border-radius: 15px 15px 0 0 !important;
}
html:root[data-shell="portal"][${THEME_ATTR}] [data-redesigned-composer] > .status-drawer:not([data-collapsed]):has([data-slot="composer-status-stack"]) ~ [data-portal-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-redesigned-composer] > .status-drawer:not([data-collapsed]):has([data-slot="composer-status-stack"]) ~ [data-portal-composer] [data-slot="composer-surface"] {
  border-top-left-radius: 0 !important;
  border-top-right-radius: 0 !important;
  border-top-color: var(--ag-edge-soft) !important;
}

/* Anti-strobe while 20fps ASCII canvas runs */
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="aui_assistant-message-root"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] .composer-human-message,
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] .thread-jump-button,
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-redesigned-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"].dark[${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-redesigned-composer] [data-slot="composer-status-stack"] > div {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  transition: none !important;
}
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="aui_assistant-message-root"] {
  background-color: var(--ag-card-bg);
  background-image: var(--ag-card-sheen);
}
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] .thread-jump-button {
  background: var(--ag-jump-bg) !important;
  color: var(--ag-base) !important;
  border-color: var(--ag-edge) !important;
  box-shadow: var(--ag-shadow-card) !important;
}
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-redesigned-composer] [data-slot="composer-status-stack"] > div {
  background-color: var(--ag-status-bg) !important;
}
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-redesigned-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"],
html:root[data-shell="portal"].dark[${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"] {
  background-color: var(--ag-composer-bg) !important;
}
html[${THEME_ATTR}][${ATTR}="on"] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-redesigned-composer] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"][${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"]:focus-within,
html:root[data-shell="portal"].dark[${THEME_ATTR}][${ATTR}="on"] [data-portal-composer] [data-slot="composer-surface"]:focus-within {
  background-color: var(--ag-composer-focus) !important;
}

/* Classic profile rail */
html[${THEME_ATTR}] [data-slot="profile-rail"] {
  background: var(--ag-rail-bg);
  backdrop-filter: blur(30px) saturate(130%);
  -webkit-backdrop-filter: blur(30px) saturate(130%);
  border-right: 1px solid var(--ag-edge-soft);
}

/* Accessibility fallbacks */
@media (prefers-reduced-transparency: reduce) {
  html[${THEME_ATTR}] body::before { display: none; }
  html:root[data-shell="portal"][${THEME_ATTR}] [data-contrib-shell],
  html:root[data-shell="portal"][${THEME_ATTR}] [data-tree-group]:not([data-pane-host], [data-composer-owner]),
  html:root[data-shell="portal"][${THEME_ATTR}] [data-slot="global-nav"] {
    background: var(--ag-stage-hex) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  html[${THEME_ATTR}] [data-slot="aui_thread-viewport"],
  html[${THEME_ATTR}] [data-slot="aui_assistant-message-root"],
  html[${THEME_ATTR}] [data-slot="profile-rail"],
  html[${THEME_ATTR}] [data-slot="composer-surface"],
  html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"],
  html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-status-stack"] > div {
    background: var(--ag-panel-hex) !important;
    background-image: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
}
@media (prefers-contrast: more) {
  html[${THEME_ATTR}] [data-slot="aui_thread-viewport"],
  html[${THEME_ATTR}] [data-slot="aui_assistant-message-root"],
  html[${THEME_ATTR}] [data-slot="composer-surface"],
  html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-portal-composer] [data-slot="composer-surface"],
  html:root[data-shell="portal"].dark[${THEME_ATTR}] [data-redesigned-composer] [data-slot="composer-status-stack"] > div {
    background: var(--ag-panel-hex) !important;
    background-image: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-color: var(--ag-field-stroke) !important;
  }
}
`

// ---------------------------------------------------------------------------
// Preferences & Live Mount Controller
// ---------------------------------------------------------------------------

function createPreferences(ctx) {
  const storedRawTheme = ctx.storage.get('themeVariant', ctx.storage.get('scene', DEFAULT_THEME_ID))
  const themeId = atom(resolveThemeId(storedRawTheme))
  const glyphs = atom(ctx.storage.get('glyphs', 'ascii'))
  const scale = atom(ctx.storage.get('scale', 'normal'))
  const intensity = atom(ctx.storage.get('intensity', 'balanced'))
  const calmMask = atom(ctx.storage.get('calmMask', false))
  const enabled = atom(ctx.storage.get('enabled', true))
  const glassTheme = atom(ctx.storage.get('glassTheme', true))
  const paused = atom(ctx.storage.get('paused', false))
  const react = atom(ctx.storage.get('react', true))
  const clickRipple = atom(ctx.storage.get('clickRipple', true))
  const rawFavs = ctx.storage.get('favorites', [])
  const favorites = atom(Array.isArray(rawFavs) ? rawFavs.filter((x) => Boolean(THEME_MAP[x])) : [])
  const pickerOpen = atom(false)

  const setTheme = (next) => {
    const valid = resolveThemeId(next)
    themeId.set(valid)
    ctx.storage.set('themeVariant', valid)
    if (!enabled.get()) {
      enabled.set(true)
      ctx.storage.set('enabled', true)
    }
  }

  const cycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === themeId.get())
    setTheme(THEMES[(idx + 1) % THEMES.length].id)
  }

  const randomizeTheme = (pool = THEMES) => {
    const cur = themeId.get()
    const choices = pool.filter((t) => t.id !== cur)
    const list = choices.length ? choices : THEMES
    const pick = list[Math.floor(Math.random() * list.length)]
    if (pick) setTheme(pick.id)
  }

  const setGlyphs = (next) => {
    const valid = GLYPHS.some((g) => g.id === next) ? next : 'ascii'
    glyphs.set(valid)
    ctx.storage.set('glyphs', valid)
  }

  const setScale = (next) => {
    const valid = SCALES.some((s) => s.id === next) ? next : 'normal'
    scale.set(valid)
    ctx.storage.set('scale', valid)
  }

  const setIntensity = (next) => {
    const valid = INTENSITIES.some((i) => i.id === next) ? next : 'balanced'
    intensity.set(valid)
    ctx.storage.set('intensity', valid)
  }

  const setCalmMask = (on) => {
    const next = Boolean(on)
    calmMask.set(next)
    ctx.storage.set('calmMask', next)
  }

  const setEnabled = (on) => {
    const next = Boolean(on)
    enabled.set(next)
    ctx.storage.set('enabled', next)
  }

  const setGlassTheme = (on) => {
    const next = Boolean(on)
    glassTheme.set(next)
    ctx.storage.set('glassTheme', next)
  }

  const setPaused = (on) => {
    const next = Boolean(on)
    paused.set(next)
    ctx.storage.set('paused', next)
  }

  const setReact = (on) => {
    const next = Boolean(on)
    react.set(next)
    ctx.storage.set('react', next)
  }

  const setClickRipple = (on) => {
    const next = Boolean(on)
    clickRipple.set(next)
    ctx.storage.set('clickRipple', next)
  }

  const toggleFavorite = (id) => {
    if (!THEME_MAP[id]) return
    const cur = favorites.get()
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
    favorites.set(next)
    ctx.storage.set('favorites', next)
  }

  return {
    themeId, glyphs, scale, intensity, calmMask, enabled, glassTheme, paused, react, clickRipple, favorites, pickerOpen,
    setTheme, cycleTheme, randomizeTheme, setGlyphs, setScale, setIntensity, setCalmMask, setEnabled, setGlassTheme,
    setPaused, setReact, setClickRipple, toggleFavorite
  }
}

function mountWallpaper(ctx, prefs) {
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = PLUGIN_CSS
  document.head.append(style)

  const themeVarsStyle = document.createElement('style')
  themeVarsStyle.id = THEME_VARS_STYLE_ID
  const themeStyle = document.createElement('style')
  themeStyle.id = THEME_STYLE_ID
  themeStyle.textContent = GLASS_THEME_CSS

  const canvas = document.createElement('canvas')
  canvas.id = CANVAS_ID
  canvas.className = 'hermes-abyssal-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.prepend(canvas)

  const g = canvas.getContext('2d', { alpha: true })
  let width = window.innerWidth || 1280
  let height = window.innerHeight || 800
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  let calmRect = null
  let loop = null
  let needsStaticFrame = true

  function measureCalmRect() {
    if (!prefs.calmMask.get()) {
      calmRect = null
      return
    }
    const col = document.querySelector('.portal-composer-shell') || document.querySelector('[data-chat-surface]')
    if (col) {
      const r = col.getBoundingClientRect()
      if (r.width > 60) {
        calmRect = { l: Math.round(r.left), r: Math.round(r.right) }
        return
      }
    }
    calmRect = null
  }

  const syncVisualState = () => {
    const isOn = prefs.enabled.get()
    const th = getTheme(prefs.themeId.get())
    if (isOn) {
      canvas.style.display = 'block'
      document.documentElement.setAttribute(ATTR, 'on')
    } else {
      canvas.style.display = 'none'
      document.documentElement.removeAttribute(ATTR)
    }

    if (isOn && prefs.glassTheme.get()) {
      themeVarsStyle.textContent = buildThemeVarsCss(th)
      if (!themeVarsStyle.isConnected) document.head.append(themeVarsStyle)
      if (!themeStyle.isConnected) document.head.append(themeStyle)
      document.documentElement.setAttribute(THEME_ATTR, th.id)
      document.documentElement.setAttribute(THEME_MODE_ATTR, th.light ? 'light' : 'dark')
    } else {
      document.documentElement.removeAttribute(THEME_ATTR)
      document.documentElement.removeAttribute(THEME_MODE_ATTR)
      themeVarsStyle.remove()
      themeStyle.remove()
    }
    measureCalmRect()
    needsStaticFrame = true
    loop?.wake()
  }

  function resize() {
    width = Math.max(320, window.innerWidth || 1280)
    height = Math.max(240, window.innerHeight || 800)
    dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    measureCalmRect()
    needsStaticFrame = true
    loop?.wake()
  }

  resize()
  syncVisualState()
  ctx.addEventListener(window, 'resize', resize)

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  let reducedMotion = motionQuery.matches
  let energy = 0
  let completionPulse = 0
  let simTime = 0
  let lastNow = performance.now()
  let lastBusy = Boolean(host.state.busy.get() || host.state.awaitingResponse.get())
  let lastClickAt = -Infinity
  const ripples = []

  function pausedOrReduced() {
    return Boolean(!prefs.enabled.get() || prefs.paused.get() || reducedMotion)
  }

  function triggerRipple(power = 1, originX = width * 0.5, originY = height - 68, { duration = 1.9, speed = 440 } = {}) {
    if (pausedOrReduced()) return
    const rx = Number.isFinite(originX) ? Math.max(0, Math.min(width, originX)) : width * 0.5
    const ry = Number.isFinite(originY) ? Math.max(0, Math.min(height, originY)) : height - 68
    ripples.push({ bornMs: performance.now(), x: rx, y: ry, power, duration, speed })
    if (ripples.length > 6) ripples.shift()
    needsStaticFrame = true
    loop?.wake()
  }

  ctx.addEventListener(window, 'pointerdown', (e) => {
    if (!prefs.enabled.get() || !prefs.clickRipple.get() || pausedOrReduced()) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const ts = e.timeStamp || performance.now()
    if (ts - lastClickAt < 45) return
    lastClickAt = ts
    triggerRipple(1.05, e.clientX, e.clientY, { duration: 1.55, speed: 390 })
  }, { passive: true, capture: true })

  function isAgentBusy() {
    return Boolean(prefs.react.get() && (host.state.busy.get() || host.state.awaitingResponse.get()))
  }

  const onTurnStateChange = () => {
    const nowBusy = Boolean(host.state.busy.get() || host.state.awaitingResponse.get())
    if (prefs.react.get() && lastBusy && !nowBusy && !pausedOrReduced()) {
      completionPulse = 1
      triggerRipple(1.15)
    }
    lastBusy = nowBusy
    needsStaticFrame = true
    loop?.wake()
  }

  const unsubBusy = host.state.busy.listen(onTurnStateChange)
  const unsubAwait = host.state.awaitingResponse.listen(onTurnStateChange)
  const unsubTheme = prefs.themeId.listen(syncVisualState)
  const unsubGlyphs = prefs.glyphs.listen(() => { needsStaticFrame = true; loop?.wake() })
  const unsubScale = prefs.scale.listen(() => { needsStaticFrame = true; loop?.wake() })
  const unsubIntensity = prefs.intensity.listen(() => { needsStaticFrame = true; loop?.wake() })
  const unsubCalm = prefs.calmMask.listen(syncVisualState)
  const unsubEnabled = prefs.enabled.listen(syncVisualState)
  const unsubGlass = prefs.glassTheme.listen(syncVisualState)
  const unsubPaused = prefs.paused.listen(() => { needsStaticFrame = true; loop?.wake() })
  const unsubReact = prefs.react.listen(() => { needsStaticFrame = true; loop?.wake() })
  const unsubClickRipple = prefs.clickRipple.listen(() => {
    if (!prefs.clickRipple.get()) ripples.length = 0
    needsStaticFrame = true
    loop?.wake()
  })

  const onMotionChange = () => {
    reducedMotion = motionQuery.matches
    needsStaticFrame = true
    loop?.wake()
  }
  ctx.addEventListener(motionQuery, 'change', onMotionChange)

  function drawClickRipples(nowMs, th) {
    if (!ripples.length) return
    const accRgb = parseHexRgb(th.accent)
    const echoRgb = parseHexRgb(th.beam)
    const glyphs = ['.', '·', '∘', '~', '≈', '✦', '+']

    g.save()
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = '12px Consolas, "Cascadia Mono", ui-monospace, monospace'

    for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
      const r = ripples[rIdx]
      const age = (nowMs - r.bornMs) / 1000
      if (age < 0 || age >= r.duration) continue
      const fade = 1 - age / r.duration
      const radius = 16 + age * r.speed
      const alpha = Math.min(0.88, 0.72 * fade * fade * Math.min(1.3, r.power))

      const count = Math.max(12, Math.min(44, Math.round((radius * Math.PI * 2) / 28)))
      g.fillStyle = `rgba(${accRgb[0]}, ${accRgb[1]}, ${accRgb[2]}, ${(alpha * 0.85).toFixed(3)})`
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + age * 0.9
        const px = r.x + Math.cos(ang) * radius
        const py = r.y + Math.sin(ang) * radius
        if (px < -16 || px > width + 16 || py < -16 || py > height + 16) continue
        g.fillText(glyphs[(i + rIdx) % glyphs.length], px, py)
      }

      g.lineWidth = 1.4
      g.strokeStyle = `rgba(${accRgb[0]}, ${accRgb[1]}, ${accRgb[2]}, ${(alpha * 0.56).toFixed(3)})`
      g.beginPath()
      g.arc(r.x, r.y, radius, 0, Math.PI * 2)
      g.stroke()

      if (radius > 34) {
        g.lineWidth = 1
        g.strokeStyle = `rgba(${echoRgb[0]}, ${echoRgb[1]}, ${echoRgb[2]}, ${(alpha * 0.30).toFixed(3)})`
        g.beginPath()
        g.arc(r.x, r.y, radius * 0.72, 0, Math.PI * 2)
        g.stroke()
      }
    }
    g.restore()
  }

  function draw(now) {
    if (!prefs.enabled.get()) {
      needsStaticFrame = false
      return
    }
    const dt = Math.min(0.08, Math.max(0.001, (now - lastNow) / 1000))
    lastNow = now

    const frozen = pausedOrReduced()
    const targetEnergy = isAgentBusy() ? 1 : 0
    energy += (targetEnergy - energy) * (frozen ? 1 : Math.min(1, dt * 3.5))
    completionPulse = Math.max(0, completionPulse - dt / 1.8)

    if (!frozen) {
      simTime += dt * (1 + energy * 0.85)
    }

    const nowMs = performance.now()
    for (let i = ripples.length - 1; i >= 0; i--) {
      if ((nowMs - ripples[i].bornMs) / 1000 >= ripples[i].duration) ripples.splice(i, 1)
    }

    const th = getTheme(prefs.themeId.get())
    const strength = (INTENSITIES.find((i) => i.id === prefs.intensity.get()) ?? INTENSITIES[1]).gain
    asciiEngine.render(g, width, height, th, Number(simTime.toFixed(2)), strength, calmRect, {
      energy,
      pulse: completionPulse,
      glyphs: prefs.glyphs.get(),
      scale: prefs.scale.get(),
      mask: prefs.calmMask.get()
    })

    drawClickRipples(nowMs, th)
    needsStaticFrame = false
  }

  loop = createBudgetedLoop(draw, {
    fps: 20,
    pauseWhenUnfocused: false,
    idleWhen: () =>
      (pausedOrReduced() && !needsStaticFrame) ||
      !prefs.enabled.get() ||
      (prefs.paused.get() && !needsStaticFrame && ripples.length === 0 && completionPulse <= 0.01 && energy < 0.02)
  })

  ctx.onDispose(() => {
    loop.dispose()
    unsubBusy()
    unsubAwait()
    unsubTheme()
    unsubGlyphs()
    unsubScale()
    unsubIntensity()
    unsubCalm()
    unsubEnabled()
    unsubGlass()
    unsubPaused()
    unsubReact()
    unsubClickRipple()
    document.documentElement.removeAttribute(ATTR)
    document.documentElement.removeAttribute(THEME_ATTR)
    document.documentElement.removeAttribute(THEME_MODE_ATTR)
    canvas.remove()
    themeVarsStyle.remove()
    themeStyle.remove()
    style.remove()
    asciiEngine.clearCache()
  })

  return {
    triggerRipple,
    getSimTime: () => simTime,
    wake: () => { needsStaticFrame = true; loop.wake() }
  }
}

// ---------------------------------------------------------------------------
// Gallery Dialog, Status Popover & Settings Components
// ---------------------------------------------------------------------------

function ThemePreviewThumb({ theme, glyphs, simTime, animate }) {
  const canvasRef = useRef(null)
  const visibleRef = useRef(true)

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return undefined
    let observer = null
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver((entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting)
        if (visibleRef.current) {
          const ctx = el.getContext('2d')
          if (ctx) asciiEngine.render(ctx, el.width, el.height, theme, Number(simTime.toFixed(1)), 1, null, { glyphs, mask: false })
        }
      }, { threshold: 0.05 })
      observer.observe(el)
    }
    const ctx = el.getContext('2d')
    if (ctx) asciiEngine.render(ctx, el.width, el.height, theme, Number(simTime.toFixed(1)), 1, null, { glyphs, mask: false })
    return () => observer?.disconnect()
  }, [theme.id, glyphs])

  useEffect(() => {
    if (!animate || !visibleRef.current) return undefined
    let raf = 0
    let last = 0
    let t = simTime
    const step = (now) => {
      raf = requestAnimationFrame(step)
      if (now - last < 140) return
      last = now
      t += 0.14
      const el = canvasRef.current
      const ctx = el?.getContext('2d')
      if (ctx) asciiEngine.render(ctx, el.width, el.height, theme, Number(t.toFixed(2)), 1, null, { glyphs, mask: false })
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [animate, theme.id, glyphs])

  return jsx('canvas', {
    ref: canvasRef,
    width: 176,
    height: 99,
    className: 'hermes-ag-preview-canvas',
    'aria-hidden': 'true'
  })
}

function ThemeGalleryDialog({ prefs, engine }) {
  const isOpen = useValue(prefs.pickerOpen)
  const activeId = useValue(prefs.themeId)
  const glyphs = useValue(prefs.glyphs)
  const scale = useValue(prefs.scale)
  const calmMask = useValue(prefs.calmMask)
  const enabled = useValue(prefs.enabled)
  const glassTheme = useValue(prefs.glassTheme)
  const clickRipple = useValue(prefs.clickRipple)
  const paused = useValue(prefs.paused)
  const favorites = useValue(prefs.favorites)

  const [query, setQuery] = useState('')
  const [filterTab, setFilterTab] = useState('all')
  const [hoveredId, setHoveredId] = useState(null)
  const [collapsed, setCollapsed] = useState(() => new Set())

  const favSet = useMemo(() => new Set(favorites), [favorites])
  const curTheme = getTheme(activeId)
  const baseSimTime = engine?.getSimTime?.() || 1.2

  const { grouped, totalMatched } = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const buckets = new Map(CATEGORIES.map((c) => [c.id, []]))
    let matched = 0

    for (const t of THEMES) {
      const isFav = favSet.has(t.id)
      const tabOk =
        filterTab === 'all' ||
        (filterTab === 'favorites' && isFav) ||
        (filterTab === 'light' && Boolean(t.light)) ||
        (filterTab === 'dark' && !t.light)
      if (!tabOk) continue

      if (terms.length) {
        const hay = `${t.name} ${t.id} ${t.category} ${CATEGORY_MAP[t.category] || ''} ${t.light ? 'light' : 'dark'} ${isFav ? 'favorite star' : ''} ${t.tags}`.toLowerCase()
        if (!terms.every((w) => hay.includes(w))) continue
      }

      const arr = buckets.get(t.category) || buckets.get('ocean')
      arr.push(t)
      matched++
    }

    return {
      grouped: CATEGORIES.map((c) => [c.id, c.label, buckets.get(c.id) || []]).filter(([, , list]) => list.length > 0),
      totalMatched: matched
    }
  }, [query, filterTab, favSet])

  const toggleSec = (cid) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(cid)) next.delete(cid)
      else next.add(cid)
      return next
    })
  }

  return jsx(Dialog, {
    open: isOpen,
    onOpenChange: (next) => prefs.pickerOpen.set(next),
    children: jsxs(DialogContent, {
      className: 'hermes-ag-gallery-shell',
      style: { width: 'min(820px, 94vw)', maxWidth: '94vw', maxHeight: '86vh', padding: 0 },
      bodyClassName: 'hermes-ag-gallery-body',
      children: [
        jsx(DialogHeader, {
          children: jsxs('div', {
            className: 'hermes-ag-gallery-top',
            children: [
              jsxs('div', {
                className: 'hermes-ag-gallery-heading',
                children: [
                  jsx(DialogTitle, { icon: icons.Palette, children: 'Abyssal ASCII Gallery' }),
                  jsx(Badge, { variant: 'muted', size: 'xs', children: `${THEMES.length} scenes` }),
                  jsx(Badge, {
                    variant: enabled ? 'default' : 'outline',
                    size: 'xs',
                    children: enabled ? `${curTheme.name} · ${curTheme.light ? 'Light' : 'Dark'}` : 'Off'
                  })
                ]
              }),
              jsxs('div', {
                className: 'hermes-ag-actions',
                children: [
                  jsx(Button, {
                    variant: 'outline',
                    size: 'xs',
                    onClick: () => prefs.randomizeTheme(),
                    children: jsxs('span', {
                      className: 'inline-flex items-center gap-1',
                      children: [jsx(icons.RefreshCw, { className: 'size-3' }), 'Shuffle']
                    })
                  }),
                  jsx(Button, {
                    variant: enabled ? 'outline' : 'default',
                    size: 'xs',
                    onClick: () => prefs.setEnabled(!enabled),
                    children: jsxs('span', {
                      className: 'inline-flex items-center gap-1',
                      children: [jsx(icons.Power, { className: 'size-3' }), enabled ? 'Turn Off' : 'Turn On']
                    })
                  })
                ]
              })
            ]
          })
        }, 'hdr'),
        jsxs('div', {
          className: 'hermes-ag-gallery-controls',
          children: [
            jsx('div', {
              className: 'hermes-ag-search-wrap',
              children: jsx(SearchField, {
                value: query,
                onChange: setQuery,
                placeholder: `Search ${THEMES.length} scenes (e.g. whale, koi, rain, sakura, retro)…`,
                variant: 'box',
                escapeClears: true
              })
            }),
            jsx(SegmentedControl, {
              options: FILTER_TABS,
              value: filterTab,
              onChange: setFilterTab,
              sizing: 'content'
            })
          ]
        }, 'ctrls'),
        jsx('div', {
          className: 'hermes-ag-gallery-scroll',
          children: totalMatched === 0
            ? jsx('div', {
                className: 'hermes-ag-empty',
                children: filterTab === 'favorites' && !query.trim()
                  ? 'No favorites yet — click the ★ star icon on any wallpaper card.'
                  : 'No wallpapers match your search.'
              })
            : grouped.map(([cid, label, list]) => {
                const isSearching = Boolean(query.trim()) || filterTab === 'favorites'
                const isCollapsed = !isSearching && collapsed.has(cid)
                return jsxs('div', {
                  children: [
                    jsxs('button', {
                      type: 'button',
                      className: 'hermes-ag-sec-head',
                      onClick: () => toggleSec(cid),
                      'aria-expanded': String(!isCollapsed),
                      children: [
                        jsx(isCollapsed ? icons.ChevronRight : icons.ChevronDown, { className: 'size-3.5' }),
                        jsx('span', { children: label }),
                        jsx('span', { className: 'hermes-ag-sec-line' }),
                        jsx('span', { children: String(list.length) })
                      ]
                    }),
                    !isCollapsed && jsx('div', {
                      className: 'hermes-ag-sec-grid',
                      children: list.map((t) => {
                        const isActive = enabled && activeId === t.id
                        const isFav = favSet.has(t.id)
                        return jsxs('button', {
                          type: 'button',
                          className: 'hermes-ag-card',
                          'data-theme-card': t.id,
                          'data-active': String(isActive),
                          onClick: () => prefs.setTheme(t.id),
                          onPointerEnter: () => setHoveredId(t.id),
                          onPointerLeave: () => setHoveredId((prev) => (prev === t.id ? null : prev)),
                          children: [
                            jsxs('div', {
                              className: 'hermes-ag-preview-wrap',
                              children: [
                                jsx(ThemePreviewThumb, {
                                  theme: t,
                                  glyphs,
                                  simTime: baseSimTime,
                                  animate: isOpen && (isActive || hoveredId === t.id)
                                }),
                                jsx('span', {
                                  role: 'button',
                                  tabIndex: 0,
                                  className: 'hermes-ag-fav-btn',
                                  'data-fav': String(isFav),
                                  'aria-label': isFav ? `Remove ${t.name} from favorites` : `Favorite ${t.name}`,
                                  onClick: (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    prefs.toggleFavorite(t.id)
                                  },
                                  onKeyDown: (e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.stopPropagation()
                                      e.preventDefault()
                                      prefs.toggleFavorite(t.id)
                                    }
                                  },
                                  children: jsx(icons.Star, { className: 'size-3' })
                                })
                              ]
                            }),
                            jsxs('div', {
                              className: 'hermes-ag-card-meta',
                              children: [
                                jsx('span', { className: 'hermes-ag-card-name', children: t.name }),
                                jsx('span', { className: 'hermes-ag-card-kind', children: t.light ? 'Light' : 'Dark' })
                              ]
                            })
                          ]
                        }, t.id)
                      })
                    })
                  ]
                }, cid)
              })
        }, 'grid'),
        jsxs('div', {
          className: 'hermes-ag-gallery-footer',
          children: [
            jsxs('div', {
              className: 'hermes-ag-footer-group',
              children: [
                jsx('span', { children: 'Glyphs:' }),
                jsx(SegmentedControl, { options: GLYPHS, value: glyphs, onChange: prefs.setGlyphs, sizing: 'content' }),
                jsx('span', { children: 'Grid:' }),
                jsx(SegmentedControl, { options: SCALES, value: scale, onChange: prefs.setScale, sizing: 'content' })
              ]
            }),
            jsxs('div', {
              className: 'hermes-ag-footer-group',
              children: [
                jsxs('label', {
                  className: 'hermes-ag-inline-check',
                  children: [
                    jsx('input', {
                      type: 'checkbox',
                      checked: glassTheme,
                      onChange: (e) => prefs.setGlassTheme(e.target.checked)
                    }),
                    'Adaptive Glass UI'
                  ]
                }),
                jsxs('label', {
                  className: 'hermes-ag-inline-check',
                  children: [
                    jsx('input', {
                      type: 'checkbox',
                      checked: calmMask,
                      onChange: (e) => prefs.setCalmMask(e.target.checked)
                    }),
                    'Calm behind chat'
                  ]
                }),
                jsxs('label', {
                  className: 'hermes-ag-inline-check',
                  children: [
                    jsx('input', {
                      type: 'checkbox',
                      checked: clickRipple,
                      onChange: (e) => prefs.setClickRipple(e.target.checked)
                    }),
                    'Click ripples'
                  ]
                }),
                jsx(Button, {
                  variant: 'ghost',
                  size: 'xs',
                  onClick: () => prefs.setPaused(!paused),
                  children: paused ? 'Resume' : 'Pause'
                })
              ]
            })
          ]
        }, 'ftr')
      ]
    })
  })
}

function ControlsBody({ prefs, engine }) {
  const themeId = useValue(prefs.themeId)
  const glyphs = useValue(prefs.glyphs)
  const intensity = useValue(prefs.intensity)
  const calmMask = useValue(prefs.calmMask)
  const enabled = useValue(prefs.enabled)
  const paused = useValue(prefs.paused)
  const react = useValue(prefs.react)
  const clickRipple = useValue(prefs.clickRipple)
  const glassTheme = useValue(prefs.glassTheme)
  const busy = useValue(host.state.busy)
  const cur = getTheme(themeId)

  return jsxs('div', {
    children: [
      jsxs('div', {
        className: 'hermes-ag-head',
        children: [
          jsxs('div', {
            children: [
              jsx('div', { className: 'hermes-ag-title', children: enabled ? cur.name : 'Wallpaper Off' }),
              jsx('div', {
                className: 'hermes-ag-sub',
                children: !enabled ? 'Click Turn On or pick a scene' : paused ? 'Paused' : busy && react ? 'Active · Agent reactive' : 'Active · 20 fps'
              })
            ]
          }),
          jsxs('div', {
            className: 'hermes-ag-actions',
            children: [
              jsx(Tip, {
                label: 'Randomize scene',
                children: jsx(Button, {
                  variant: 'ghost',
                  size: 'icon-xs',
                  'aria-label': 'Randomize scene',
                  onClick: () => prefs.randomizeTheme(),
                  children: jsx(icons.RefreshCw, {})
                })
              }),
              jsx(Tip, {
                label: 'Test sonar ripple',
                children: jsx(Button, {
                  variant: 'ghost',
                  size: 'icon-xs',
                  'aria-label': 'Test sonar ripple',
                  onClick: () => engine.triggerRipple(1.25),
                  children: jsx(icons.Zap, {})
                })
              }),
              jsx(Tip, {
                label: paused ? 'Resume animation' : 'Pause animation',
                children: jsx(Button, {
                  variant: 'ghost',
                  size: 'icon-xs',
                  'aria-label': paused ? 'Resume animation' : 'Pause animation',
                  onClick: () => prefs.setPaused(!paused),
                  children: jsx(paused ? icons.Play : icons.Pause, {})
                })
              })
            ]
          })
        ]
      }),
      jsxs('div', {
        className: 'hermes-ag-gallery-trigger-row',
        children: [
          jsx(Button, {
            variant: 'outline',
            size: 'xs',
            className: 'hermes-ag-btn-grow',
            onClick: () => prefs.pickerOpen.set(true),
            children: jsxs('span', {
              className: 'inline-flex items-center gap-1.5',
              children: [jsx(icons.Palette, { className: 'size-3.5' }), `Browse ${THEMES.length} Scenes…`]
            })
          }),
          jsx(Tip, {
            label: enabled ? 'Turn off wallpaper' : 'Turn on wallpaper',
            children: jsx(Button, {
              variant: 'ghost',
              size: 'icon-xs',
              'aria-label': enabled ? 'Turn off wallpaper' : 'Turn on wallpaper',
              onClick: () => prefs.setEnabled(!enabled),
              children: jsx(icons.Power, {})
            })
          })
        ]
      }),
      jsxs('div', {
        className: 'hermes-ag-group',
        children: [
          jsx('span', { className: 'hermes-ag-label', children: 'Glyph style' }),
          jsx(SegmentedControl, {
            options: GLYPHS,
            value: glyphs,
            onChange: prefs.setGlyphs,
            sizing: 'content'
          })
        ]
      }),
      jsxs('div', {
        className: 'hermes-ag-group',
        children: [
          jsx('span', { className: 'hermes-ag-label', children: 'Light intensity' }),
          jsx(SegmentedControl, {
            options: INTENSITIES,
            value: intensity,
            onChange: prefs.setIntensity
          })
        ]
      }),
      jsx(ToggleRow, {
        label: 'Adaptive Glass UI',
        description: 'Match panels, chat bubbles & composer palette to the active theme',
        checked: glassTheme,
        onChange: prefs.setGlassTheme
      }),
      jsx(ToggleRow, {
        label: 'Calm behind chat',
        description: 'Soften ASCII density behind the chat column to keep text readable',
        checked: calmMask,
        onChange: prefs.setCalmMask
      }),
      jsx(ToggleRow, {
        label: 'Agent reactive',
        description: 'Speed up motion while thinking & trigger sonar ripple when done',
        checked: react,
        onChange: prefs.setReact
      }),
      jsx(ToggleRow, {
        label: 'Click sonar ripples',
        description: 'Emit an ASCII sonar wave from wherever you click',
        checked: clickRipple,
        onChange: prefs.setClickRipple
      })
    ]
  })
}

function StatusChip({ prefs, engine }) {
  const themeId = useValue(prefs.themeId)
  const enabled = useValue(prefs.enabled)
  const paused = useValue(prefs.paused)
  const react = useValue(prefs.react)
  const busy = useValue(host.state.busy)
  const cur = getTheme(themeId)
  const chipLabel = !enabled ? 'Wallpaper Off' : paused ? `${cur.name} · Paused` : cur.name

  return jsxs('span', {
    className: 'inline-flex items-center',
    children: [
      jsxs(Popover, {
        children: [
          jsx(PopoverTrigger, {
            asChild: true,
            children: jsx(Button, {
              variant: 'ghost',
              size: 'micro',
              'aria-label': 'Abyssal Glass & ASCII Gallery',
              children: jsxs('span', {
                className: 'hermes-ag-chip',
                'data-busy': Boolean(enabled && react && busy && !paused),
                children: [
                  jsx(icons.AudioLines, {}),
                  jsx('span', { children: chipLabel })
                ]
              })
            })
          }),
          jsx(PopoverContent, {
            side: 'top',
            align: 'end',
            className: 'hermes-ag-popover',
            'aria-label': 'ASCII Wallpaper Controls',
            children: jsx(ControlsBody, { prefs, engine })
          })
        ]
      }),
      jsx(ThemeGalleryDialog, { prefs, engine })
    ]
  })
}

function AppearanceSection({ prefs, engine }) {
  const themeId = useValue(prefs.themeId)
  const glyphs = useValue(prefs.glyphs)
  const scale = useValue(prefs.scale)
  const intensity = useValue(prefs.intensity)
  const calmMask = useValue(prefs.calmMask)
  const enabled = useValue(prefs.enabled)
  const paused = useValue(prefs.paused)
  const react = useValue(prefs.react)
  const clickRipple = useValue(prefs.clickRipple)
  const glassTheme = useValue(prefs.glassTheme)
  const cur = getTheme(themeId)

  return jsxs('div', {
    className: 'mt-4 border-t border-(--ui-stroke-hairline,rgba(255,255,255,0.1)) pt-4',
    children: [
      jsxs('div', {
        className: 'hermes-ag-appearance-preview',
        children: [
          jsx('div', {
            className: 'hermes-ag-appearance-thumb',
            children: jsx(ThemePreviewThumb, { theme: cur, glyphs, simTime: 1.4, animate: false })
          }),
          jsxs('div', {
            className: 'min-w-0 flex-1',
            children: [
              jsx('div', { className: 'hermes-ag-title', children: `${cur.name} (${cur.light ? 'Light' : 'Dark'})` }),
              jsx('div', {
                className: 'hermes-ag-sub',
                children: `${CATEGORY_MAP[cur.category] || ''} · ${THEMES.length} original scenes (Ctrl+Alt+W)`
              })
            ]
          }),
          jsxs('div', {
            className: 'hermes-ag-actions',
            children: [
              jsx(Button, {
                variant: 'outline',
                size: 'xs',
                onClick: () => prefs.randomizeTheme(),
                children: 'Shuffle'
              }),
              jsx(Button, {
                variant: 'default',
                size: 'xs',
                onClick: () => prefs.pickerOpen.set(true),
                children: `Gallery (${THEMES.length})`
              })
            ]
          })
        ]
      }),
      jsx(ToggleRow, {
        label: 'Enable ASCII wallpaper',
        description: 'Display animated procedural ASCII scenes in the app background.',
        checked: enabled,
        onChange: prefs.setEnabled
      }),
      jsx(ListRow, {
        title: 'ASCII glyph style',
        action: jsx(SegmentedControl, { options: GLYPHS, value: glyphs, onChange: prefs.setGlyphs, sizing: 'content' })
      }),
      jsx(ListRow, {
        title: 'Grid cell size',
        action: jsx(SegmentedControl, { options: SCALES, value: scale, onChange: prefs.setScale, sizing: 'content' })
      }),
      jsx(ListRow, {
        title: 'Backlight intensity',
        action: jsx(SegmentedControl, { options: INTENSITIES, value: intensity, onChange: prefs.setIntensity })
      }),
      jsx(ToggleRow, {
        label: 'Adaptive Glass UI theme',
        description: 'Style glass cards, sidebar & composer after the active scene without external skin files.',
        checked: glassTheme,
        onChange: prefs.setGlassTheme
      }),
      jsx(ToggleRow, {
        label: 'Calm scrim behind chat',
        description: 'Soften ASCII density behind the chat column to keep reading comfortable.',
        checked: calmMask,
        onChange: prefs.setCalmMask
      }),
      jsx(ToggleRow, {
        label: 'Run animation',
        checked: !paused,
        onChange: (on) => prefs.setPaused(!on)
      }),
      jsx(ToggleRow, {
        label: 'Agent-reactive sonar ripples',
        checked: react,
        onChange: prefs.setReact
      }),
      jsx(ToggleRow, {
        label: 'Click sonar ripples',
        description: 'Emit an ASCII sonar wave from wherever you click.',
        checked: clickRipple,
        onChange: prefs.setClickRipple
      }),
      jsx(ListRow, {
        title: 'Test sonar ripple',
        description: 'Emit a bright ASCII light wave from behind the composer.',
        action: jsx(Button, {
          variant: 'outline',
          size: 'xs',
          onClick: () => engine.triggerRipple(1.25),
          children: 'Test Ripple'
        })
      })
    ]
  })
}

export default {
  id: ID,
  name: 'Abyssal Glass · Original ASCII Wallpapers',
  description: '20 original procedural animated ASCII wallpapers with adaptive dark/light Glass UI and click-anywhere sonar ripples.',
  defaultEnabled: true,
  register(ctx) {
    const prefs = createPreferences(ctx)
    const engine = mountWallpaper(ctx, prefs)

    ctx.register({
      id: 'status-chip',
      area: STATUSBAR_AREAS.right,
      order: 12,
      render: () => jsx(StatusChip, { prefs, engine })
    })

    ctx.register({
      id: 'titlebar-themes',
      area: 'titleBar.tools.right',
      order: 35,
      data: {
        id: 'abyssal-themes-picker',
        label: 'Themes (ASCII Gallery)',
        icon: jsx(icons.Palette, { className: 'size-3.5' }),
        onSelect: () => prefs.pickerOpen.set(!prefs.pickerOpen.get())
      }
    })

    if (APPEARANCE_AREAS?.extra) {
      ctx.register({
        id: 'appearance-controls',
        area: APPEARANCE_AREAS.extra,
        order: 20,
        render: () => jsx(AppearanceSection, { prefs, engine })
      })
    }

    ctx.registerSettingsPage?.({
      id: 'settings',
      title: 'Abyssal ASCII Gallery',
      order: 40,
      render: () => jsx(AppearanceSection, { prefs, engine })
    })

    if (KEYBINDS_AREA) {
      ctx.register({
        id: 'keybind-gallery',
        area: KEYBINDS_AREA,
        data: {
          id: `${ID}.gallery`,
          label: 'Abyssal Glass: Open ASCII wallpaper gallery',
          category: 'Appearance',
          defaults: ['mod+alt+w'],
          run: () => prefs.pickerOpen.set(!prefs.pickerOpen.get())
        }
      })
    }

    ctx.registerMany([
      {
        id: 'cmd-gallery',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-gallery',
          label: `Abyssal Glass: Open theme gallery (${THEMES.length})`,
          icon: icons.Palette,
          keywords: ['theme', 'wallpaper', 'ascii', 'gallery', 'picker'],
          detail: () => getTheme(prefs.themeId.get()).name,
          detailVariant: 'state',
          run: () => prefs.pickerOpen.set(true)
        }
      },
      {
        id: 'cmd-random',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-random',
          label: 'Abyssal Glass: Randomize wallpaper',
          icon: icons.RefreshCw,
          keywords: ['random', 'shuffle', 'wallpaper', 'ascii'],
          detail: () => getTheme(prefs.themeId.get()).name,
          detailVariant: 'state',
          keepOpen: true,
          run: () => prefs.randomizeTheme()
        }
      },
      {
        id: 'cmd-toggle',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-toggle',
          label: 'Abyssal Glass: Toggle animation',
          icon: icons.Play,
          keywords: ['wallpaper', 'ascii', 'animation', 'pause'],
          detail: () => (prefs.paused.get() ? 'Paused' : 'Running'),
          detailVariant: 'state',
          keepOpen: true,
          run: () => prefs.setPaused(!prefs.paused.get())
        }
      },
      {
        id: 'cmd-scene',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-scene',
          label: 'Abyssal Glass: Cycle glyph style',
          icon: icons.SlidersHorizontal,
          keywords: ['glyph', 'ascii', 'braille', 'blocks', 'katakana'],
          detail: () => (GLYPHS.find((g) => g.id === prefs.glyphs.get()) ?? GLYPHS[0]).label,
          detailVariant: 'state',
          keepOpen: true,
          run: () => {
            const idx = GLYPHS.findIndex((g) => g.id === prefs.glyphs.get())
            prefs.setGlyphs(GLYPHS[(idx + 1) % GLYPHS.length].id)
          }
        }
      },
      {
        id: 'cmd-ripple',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-ripple',
          label: 'Abyssal Glass: Trigger sonar ripple',
          icon: icons.Zap,
          keywords: ['ripple', 'sonar', 'effect'],
          run: () => engine.triggerRipple(1.25)
        }
      },
      {
        id: 'cmd-theme',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-theme',
          label: 'Abyssal Glass: Toggle Glass UI theming',
          icon: icons.Palette,
          keywords: ['theme', 'glass', 'skin', 'ui'],
          detail: () => (prefs.glassTheme.get() ? 'On' : 'Off'),
          detailVariant: 'state',
          keepOpen: true,
          run: () => prefs.setGlassTheme(!prefs.glassTheme.get())
        }
      },
      {
        id: 'cmd-theme-variant',
        area: PALETTE_AREA,
        data: {
          id: 'abyssal-theme-variant',
          label: 'Abyssal Glass: Next wallpaper',
          icon: icons.Palette,
          keywords: ['theme', 'next', 'wallpaper', 'ascii'],
          detail: () => getTheme(prefs.themeId.get()).name,
          detailVariant: 'state',
          keepOpen: true,
          run: () => prefs.cycleTheme()
        }
      }
    ])
  }
}
