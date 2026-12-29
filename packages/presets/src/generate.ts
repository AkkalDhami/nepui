import {
  BASES,
  DEFAULT_BASE,
  DEFAULT_STATE,
  DENSITIES,
  RADII,
  SCALES,
  SHADOWS,
  THEMES,
  TOKEN_GROUPS,
  type Mode,
  type ThemeState,
  type TokenMap,
} from "./data"

export const isHex = (value: string) => /^#[0-9a-fA-F]{6}$/.test(value)

function toRgb(hex: string): number[] {
  const h = hex.replace("#", "")
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
}

function toHex(rgb: number[]) {
  return (
    "#" +
    rgb
      .map((v) =>
        Math.round(Math.max(0, Math.min(255, v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  )
}

function mix(a: string, b: string, t: number) {
  const x = toRgb(a.slice(0, 7))
  const y = toRgb(b.slice(0, 7))
  return toHex(x.map((v, i) => v + (y[i] - v) * t))
}

function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const readableOn = (bg: string) =>
  contrast(bg, "#ffffff") >= 4.5 ? "#ffffff" : "#0a0a0a"

function shadowSet(small: number, large: number): TokenMap {
  const c = (a: number) => `rgb(0 0 0 / ${a})`
  return {
    "shadow-sm": `0 1px 2px 0 ${c(small)}`,
    shadow: `0 1px 3px 0 ${c(large)}, 0 1px 2px -1px ${c(large)}`,
    "shadow-md": `0 4px 6px -1px ${c(large)}, 0 2px 4px -2px ${c(large)}`,
    "shadow-lg": `0 10px 15px -3px ${c(large)}, 0 4px 6px -4px ${c(large)}`,
  }
}

function themeColor(state: ThemeState, mode: Mode) {
  if (state.theme === "custom") {
    const c = isHex(state.custom) ? state.custom.toLowerCase() : "#7c3aed"
    return mode === "light" ? c : mix(c, "#000000", 0.08)
  }
  const t = THEMES.find((x) => x.id === state.theme) ?? THEMES[0]
  return mode === "light" ? t.light : t.dark
}

function baseTokens(state: ThemeState, mode: Mode): TokenMap {
  if (state.base === "default") return { ...DEFAULT_BASE[mode] }
  const s = SCALES[state.base]
  if (mode === "light") {
    return {
      background: "#ffffff",
      foreground: s[950],
      card: "#ffffff",
      "card-foreground": s[950],
      popover: "#ffffff",
      "popover-foreground": s[950],
      secondary: s[100],
      "secondary-foreground": s[900],
      muted: s[100],
      "muted-foreground": s[500],
      accent: s[100],
      "accent-foreground": s[900],
      border: s[200],
      input: s[200],
      ring: s[400],
    }
  }
  return {
    background: s[950],
    foreground: s[50],
    card: s[950],
    "card-foreground": s[50],
    popover: s[950],
    "popover-foreground": s[50],
    secondary: s[800],
    "secondary-foreground": s[50],
    muted: s[800],
    "muted-foreground": s[400],
    accent: s[800],
    "accent-foreground": s[50],
    border: "#ffffff1a",
    input: "#ffffff26",
    ring: s[500],
  }
}

export function tokenMap(state: ThemeState, mode: Mode): TokenMap {
  const t: TokenMap = baseTokens(state, mode)
  const radius = RADII.find((x) => x.id === state.radius) ?? RADII[3]
  const full = state.radius === "full"

  t.radius = radius.value
  t["radius-sm"] = full
    ? "var(--np-radius-full)"
    : "calc(var(--np-radius) * 0.6)"
  t["radius-md"] = full
    ? "var(--np-radius-full)"
    : "calc(var(--np-radius) * 0.8)"
  t["radius-lg"] = "var(--np-radius)"
  t["radius-xl"] = "calc(var(--np-radius) * 1.4)"
  t["radius-2xl"] = "calc(var(--np-radius) * 1.8)"
  t["radius-3xl"] = "calc(var(--np-radius) * 2.2)"
  t["radius-4xl"] = "calc(var(--np-radius) * 2.6)"
  t["radius-full"] = "9999px"
  t.spacing = (
    DENSITIES.find((x) => x.id === state.density) ?? DENSITIES[1]
  ).value

  if (state.theme === "default") {
    t.primary = mode === "light" ? "#000000" : "#ffffff"
    t["primary-foreground"] = mode === "light" ? "#ffffff" : "#000000"
  } else {
    const primary = themeColor(state, mode)
    t.primary = primary
    t["primary-foreground"] = readableOn(primary)
    t.ring = primary
    if (state.tint) {
      const amount = mode === "light" ? 0.07 : 0.12
      for (const k of ["secondary", "muted", "accent"])
        t[k] = mix(t[k], primary, amount)
    }
  }

  t.destructive = "#e7000b"
  if (mode === "light") {
    Object.assign(t, {
      success: "#16a34a",
      "success-foreground": "#fafafa",
      warning: "#d97706",
      "warning-foreground": "#fafafa",
    })
  } else {
    Object.assign(t, {
      success: "#01a041",
      "success-foreground": "#f0fdf4",
      warning: "#ad4407",
      "warning-foreground": "#fffbeb",
    })
  }

  if (state.shadow === "none") {
    for (const k of ["shadow-sm", "shadow", "shadow-md", "shadow-lg"])
      t[k] = "0 0 #0000"
  } else {
    const strong = state.shadow === "strong"
    Object.assign(
      t,
      mode === "light"
        ? shadowSet(strong ? 0.1 : 0.05, strong ? 0.2 : 0.1)
        : shadowSet(strong ? 0.5 : 0.3, strong ? 0.6 : 0.4)
    )
  }
  return t
}

/** Inline custom properties for the live preview wrapper. */
export function previewVars(
  state: ThemeState,
  mode: Mode
): Record<string, string> {
  const out: Record<string, string> = { colorScheme: mode }
  for (const [k, v] of Object.entries(tokenMap(state, mode)))
    out[`--np-${k}`] = v
  return out
}

function line(key: string, value: string, indent: string) {
  return key === "shadow-md" || key === "shadow-lg"
    ? `${indent}--np-${key}:\n${indent}  ${value};`
    : `${indent}--np-${key}: ${value};`
}

function block(
  selector: string,
  mode: Mode,
  state: ThemeState,
  indent: string,
  onlyChanged: boolean
) {
  const map = tokenMap(state, mode)
  const ref = onlyChanged ? tokenMap(DEFAULT_STATE, mode) : null
  const inner = `${indent}  `
  const groups = TOKEN_GROUPS.map((g) =>
    g
      .filter((k) => !ref || ref[k] !== map[k])
      .map((k) => line(k, map[k], inner))
      .join("\n")
  ).filter(Boolean)
  if (!groups.length) return ""
  const scheme = onlyChanged ? "" : `${inner}color-scheme: ${mode};\n\n`
  return `${indent}${selector} {\n${scheme}${groups.join("\n\n")}\n${indent}}`
}

const DARK_SELECTOR = '.dark,\n[data-theme="dark"]'
const MEDIA_SELECTOR = ':root:not([data-theme="light"]):not(.light)'

export function fullCss(state: ThemeState) {
  return [
    "/* nepui — design tokens */",
    "",
    block(":root", "light", state, "", false),
    "",
    "/* Explicit dark theme — class or data-attribute toggle (next-themes, etc.) */",
    block(DARK_SELECTOR, "dark", state, "", false),
    "",
    "/* OS-level dark mode when no explicit theme has been chosen */",
    "@media (prefers-color-scheme: dark) {",
    block(MEDIA_SELECTOR, "dark", state, "  ", false),
    "}",
    "",
  ].join("\n")
}

export function overridesCss(state: ThemeState) {
  const light = block(":root", "light", state, "", true)
  const dark = block(DARK_SELECTOR, "dark", state, "", true)
  const media = block(MEDIA_SELECTOR, "dark", state, "  ", true)
  const parts = [
    light,
    dark && `/* Explicit dark theme */\n${dark}`,
    media &&
      `/* OS-level dark mode when no explicit theme has been chosen */\n@media (prefers-color-scheme: dark) {\n${media}\n}`,
  ].filter(Boolean)
  if (!parts.length)
    return "/* Nothing to override: this is the default nepui theme. */\n"
  return `/* Load this after tokens.css. */\n\n${parts.join("\n\n")}\n`
}

const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const PRESET_VERSION = "n"
const PRESET_BITS = 40

const toBase62 = (value: number) => {
  if (value === 0) return "0"
  let result = ""
  let n = value
  while (n > 0) {
    result = BASE62[n % 62] + result
    n = Math.floor(n / 62)
  }
  return result
}

const fromBase62 = (value: string) => {
  let result = 0
  for (const char of value) {
    const index = BASE62.indexOf(char)
    if (index === -1) return null
    result = result * 62 + index
    if (!Number.isSafeInteger(result)) return null
  }
  return result
}

const indexOf = (list: { id: string }[], id: string) =>
  Math.max(
    0,
    list.findIndex((item) => item.id === id)
  )

const readField = (bits: number, offset: number, size: number) =>
  Math.floor(bits / 2 ** offset) % 2 ** size

// Preset codes are reversible: options are bit-packed into a safe integer,
// encoded as base62, and prefixed with a version character.
export function encodePreset(s: ThemeState) {
  const custom = isHex(s.custom) ? s.custom.toLowerCase() : DEFAULT_STATE.custom
  const themeIndex =
    s.theme === "custom" ? THEMES.length : indexOf(THEMES, s.theme)
  const fields: [number, number][] = [
    [indexOf(BASES, s.base), 0],
    [themeIndex, 3],
    [parseInt(custom.slice(1), 16), 8],
    [indexOf(RADII, s.radius), 32],
    [indexOf(DENSITIES, s.density), 35],
    [indexOf(SHADOWS, s.shadow), 37],
    [s.tint ? 1 : 0, 39],
  ]

  let bits = 0
  for (const [index, offset] of fields) bits += index * 2 ** offset
  return PRESET_VERSION + toBase62(bits)
}

function decodeLegacyPreset(
  code: string,
  current: ThemeState
): ThemeState | null {
  const p = code.split(".")
  if (p.length !== 7 || p[0] !== "np1") return null
  const has = (list: { id: string }[], id: string) =>
    list.some((x) => x.id === id)
  const next: ThemeState = { ...current }
  if (!has(BASES, p[1])) return null
  next.base = p[1] as ThemeState["base"]
  if (/^c[0-9a-f]{6}$/.test(p[2])) {
    next.theme = "custom"
    next.custom = `#${p[2].slice(1)}`
  } else if (has(THEMES, p[2])) {
    next.theme = p[2] as ThemeState["theme"]
  } else return null
  if (!has(RADII, p[3]) || !has(DENSITIES, p[4]) || !has(SHADOWS, p[5]))
    return null
  if (p[6] !== "0" && p[6] !== "1") return null
  next.radius = p[3] as ThemeState["radius"]
  next.density = p[4] as ThemeState["density"]
  next.shadow = p[5] as ThemeState["shadow"]
  next.tint = p[6] === "1"
  return next
}

export function decodePreset(
  code: string,
  current: ThemeState
): ThemeState | null {
  const value = code.trim()
  if (value.startsWith("np1.")) return decodeLegacyPreset(value, current)
  if (value.length < 2 || value.length > 9 || value[0] !== PRESET_VERSION)
    return null

  const bits = fromBase62(value.slice(1))
  if (bits === null || bits >= 2 ** PRESET_BITS) return null

  const baseIndex = readField(bits, 0, 3)
  const themeIndex = readField(bits, 3, 5)
  const radiusIndex = readField(bits, 32, 3)
  const densityIndex = readField(bits, 35, 2)
  const shadowIndex = readField(bits, 37, 2)
  const tintIndex = readField(bits, 39, 1)

  if (
    baseIndex >= BASES.length ||
    themeIndex > THEMES.length ||
    radiusIndex >= RADII.length ||
    densityIndex >= DENSITIES.length ||
    shadowIndex >= SHADOWS.length ||
    tintIndex > 1
  )
    return null

  const rgb = readField(bits, 8, 24)
  return {
    base: BASES[baseIndex].id,
    theme: themeIndex === THEMES.length ? "custom" : THEMES[themeIndex].id,
    custom: `#${rgb.toString(16).padStart(6, "0")}`,
    radius: RADII[radiusIndex].id,
    density: DENSITIES[densityIndex].id,
    shadow: SHADOWS[shadowIndex].id,
    tint: tintIndex === 1,
  }
}
