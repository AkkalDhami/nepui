export type BaseId = "default" | "neutral" | "stone" | "zinc" | "slate" | "gray"
export type ThemeId =
  | "default"
  | "blue"
  | "sky"
  | "cyan"
  | "teal"
  | "mint"
  | "emerald"
  | "green"
  | "lime"
  | "yellow"
  | "amber"
  | "gold"
  | "orange"
  | "coral"
  | "red"
  | "maroon"
  | "rose"
  | "pink"
  | "fuchsia"
  | "purple"
  | "violet"
  | "indigo"
  | "brown"
  | "navy"
  | "vercel"
  | "x"
  | "twitter"
  | "claude"
  | "linear"
  | "spotify"
  | "custom"
export type RadiusId = "none" | "sm" | "md" | "lg" | "xl" | "full"
export type DensityId = "compact" | "default" | "comfortable"
export type ShadowId = "none" | "default" | "strong"
export type Mode = "light" | "dark"

export type ThemeState = {
  base: BaseId
  theme: ThemeId
  custom: string
  radius: RadiusId
  density: DensityId
  shadow: ShadowId
  tint: boolean
}

export type TokenMap = Record<string, string>

export const SCALES: Record<
  Exclude<BaseId, "default">,
  Record<number, string>
> = {
  neutral: {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#e5e5e5",
    400: "#a3a3a3",
    500: "#737373",
    800: "#262626",
    900: "#171717",
    950: "#0a0a0a",
  },
  stone: {
    50: "#fafaf9",
    100: "#f5f5f4",
    200: "#e7e5e4",
    400: "#a8a29e",
    500: "#78716c",
    800: "#292524",
    900: "#1c1917",
    950: "#0c0a09",
  },
  zinc: {
    50: "#fafafa",
    100: "#f4f4f5",
    200: "#e4e4e7",
    400: "#a1a1aa",
    500: "#71717a",
    800: "#27272a",
    900: "#18181b",
    950: "#09090b",
  },
  slate: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    400: "#94a3b8",
    500: "#64748b",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    400: "#9ca3af",
    500: "#6b7280",
    800: "#1f2937",
    900: "#111827",
    950: "#030712",
  },
}

export const DEFAULT_BASE: Record<Mode, TokenMap> = {
  light: {
    background: "#ffffff",
    foreground: "#0a0a0a",
    card: "#ffffff",
    "card-foreground": "#0a0a0a",
    popover: "#ffffff",
    "popover-foreground": "#0a0a0a",
    secondary: "#f4f4f5",
    "secondary-foreground": "#18181b",
    muted: "#f4f4f5",
    "muted-foreground": "#737373",
    accent: "#f4f4f5",
    "accent-foreground": "#18181b",
    border: "#e5e5e5",
    input: "#e4e4e7",
    ring: "#a1a1a1",
  },
  dark: {
    background: "#0a0a0a",
    foreground: "#fafafa",
    card: "#0a0a0a",
    "card-foreground": "#fafafa",
    popover: "#0a0a0a",
    "popover-foreground": "#fafafa",
    secondary: "#27272a",
    "secondary-foreground": "#fafafa",
    muted: "#27272a",
    "muted-foreground": "#a1a1aa",
    accent: "#27272a",
    "accent-foreground": "#fafafa",
    border: "#ffffff1a",
    input: "#ffffff26",
    ring: "#737373",
  },
}

export const BASES: { id: BaseId; name: string }[] = [
  { id: "default", name: "Default" },
  { id: "neutral", name: "Neutral" },
  { id: "stone", name: "Stone" },
  { id: "zinc", name: "Zinc" },
  { id: "slate", name: "Slate" },
  { id: "gray", name: "Gray" },
]

export const THEMES: {
  id: Exclude<ThemeId, "custom">
  name: string
  light: string
  dark: string
}[] = [
  { id: "default", name: "Default", light: "#000000", dark: "#ffffff" },
  { id: "blue", name: "Blue", light: "#2563eb", dark: "#2563eb" },
  { id: "sky", name: "Sky", light: "#0284c7", dark: "#0369a1" },
  { id: "cyan", name: "Cyan", light: "#0891b2", dark: "#0e7490" },
  { id: "teal", name: "Teal", light: "#0d9488", dark: "#0f766e" },
  { id: "mint", name: "Mint", light: "#0f9d76", dark: "#047857" },
  { id: "emerald", name: "Emerald", light: "#059669", dark: "#047857" },
  { id: "green", name: "Green", light: "#16a34a", dark: "#15803d" },
  { id: "lime", name: "Lime", light: "#65a30d", dark: "#4d7c0f" },
  { id: "yellow", name: "Yellow", light: "#eab308", dark: "#a16207" },
  { id: "amber", name: "Amber", light: "#d97706", dark: "#b45309" },
  { id: "gold", name: "Gold", light: "#ca8a04", dark: "#a16207" },
  { id: "orange", name: "Orange", light: "#ea580c", dark: "#c2410c" },
  { id: "coral", name: "Coral", light: "#e85d3f", dark: "#c2410c" },
  { id: "red", name: "Red", light: "#dc2626", dark: "#b91c1c" },
  { id: "maroon", name: "Maroon", light: "#9f1239", dark: "#9f1239" },
  { id: "rose", name: "Rose", light: "#e11d48", dark: "#be123c" },
  { id: "pink", name: "Pink", light: "#db2777", dark: "#be185d" },
  { id: "fuchsia", name: "Fuchsia", light: "#c026d3", dark: "#a21caf" },
  { id: "purple", name: "Purple", light: "#9333ea", dark: "#7e22ce" },
  { id: "violet", name: "Violet", light: "#7c3aed", dark: "#6d28d9" },
  { id: "indigo", name: "Indigo", light: "#4f46e5", dark: "#4338ca" },
  { id: "brown", name: "Brown", light: "#92400e", dark: "#92400e" },
  { id: "navy", name: "Navy", light: "#1e3a8a", dark: "#1e3a8a" },
  { id: "vercel", name: "Vercel", light: "#000000", dark: "#ffffff" },
  { id: "x", name: "X", light: "#000000", dark: "#ffffff" },
  { id: "twitter", name: "Twitter", light: "#0c6fba", dark: "#0c6fba" },
  { id: "claude", name: "Claude", light: "#d97757", dark: "#b45335" },
  { id: "linear", name: "Linear", light: "#5e5ce6", dark: "#5e5ce6" },
  { id: "spotify", name: "Spotify", light: "#15803d", dark: "#15803d" },
]

export const RADII: {
  id: RadiusId
  name: string
  value: string
  glyph: number
}[] = [
  { id: "none", name: "None", value: "0rem", glyph: 0 },
  { id: "sm", name: "SM", value: "0.375rem", glyph: 4 },
  { id: "md", name: "MD", value: "0.5rem", glyph: 6 },
  { id: "lg", name: "LG", value: "0.625rem", glyph: 8 },
  { id: "xl", name: "XL", value: "1rem", glyph: 11 },
  { id: "full", name: "Full", value: "1.25rem", glyph: 16 },
]

export const DENSITIES: { id: DensityId; name: string; value: string }[] = [
  { id: "compact", name: "Compact", value: "0.2rem" },
  { id: "default", name: "Default", value: "0.25rem" },
  { id: "comfortable", name: "Roomy", value: "0.3rem" },
]

export const SHADOWS: { id: ShadowId; name: string }[] = [
  { id: "none", name: "None" },
  { id: "default", name: "Default" },
  { id: "strong", name: "Strong" },
]

export const DEFAULT_STATE: ThemeState = {
  base: "default",
  theme: "default",
  custom: "#7c3aed",
  radius: "lg",
  density: "default",
  shadow: "default",
  tint: false,
}

export const PRESETS: { name: string; state: Omit<ThemeState, "custom"> }[] = [
  {
    name: "Default",
    state: {
      base: "default",
      theme: "default",
      radius: "lg",
      density: "default",
      shadow: "default",
      tint: false,
    },
  },
  {
    name: "Ocean",
    state: {
      base: "slate",
      theme: "blue",
      radius: "lg",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Forest",
    state: {
      base: "stone",
      theme: "green",
      radius: "md",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Ember",
    state: {
      base: "stone",
      theme: "orange",
      radius: "xl",
      density: "comfortable",
      shadow: "strong",
      tint: false,
    },
  },
  {
    name: "Grape",
    state: {
      base: "zinc",
      theme: "violet",
      radius: "xl",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Candy",
    state: {
      base: "neutral",
      theme: "pink",
      radius: "full",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Blueprint",
    state: {
      base: "slate",
      theme: "cyan",
      radius: "none",
      density: "compact",
      shadow: "none",
      tint: false,
    },
  },
  {
    name: "Mono sharp",
    state: {
      base: "zinc",
      theme: "default",
      radius: "none",
      density: "compact",
      shadow: "none",
      tint: false,
    },
  },
  {
    name: "Sunset",
    state: {
      base: "neutral",
      theme: "coral",
      radius: "full",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Citrus",
    state: {
      base: "stone",
      theme: "amber",
      radius: "lg",
      density: "default",
      shadow: "none",
      tint: false,
    },
  },
  {
    name: "Mint",
    state: {
      base: "zinc",
      theme: "mint",
      radius: "xl",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Skyline",
    state: {
      base: "slate",
      theme: "sky",
      radius: "md",
      density: "compact",
      shadow: "strong",
      tint: false,
    },
  },
  {
    name: "Lavender",
    state: {
      base: "neutral",
      theme: "purple",
      radius: "full",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Bubblegum",
    state: {
      base: "neutral",
      theme: "fuchsia",
      radius: "full",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Evergreen",
    state: {
      base: "stone",
      theme: "emerald",
      radius: "md",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Lagoon",
    state: {
      base: "slate",
      theme: "teal",
      radius: "xl",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Rosewood",
    state: {
      base: "stone",
      theme: "maroon",
      radius: "sm",
      density: "compact",
      shadow: "strong",
      tint: false,
    },
  },
  {
    name: "Sandstone",
    state: {
      base: "stone",
      theme: "brown",
      radius: "lg",
      density: "comfortable",
      shadow: "default",
      tint: false,
    },
  },
  {
    name: "Golden",
    state: {
      base: "neutral",
      theme: "gold",
      radius: "md",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Midnight",
    state: {
      base: "slate",
      theme: "navy",
      radius: "full",
      density: "compact",
      shadow: "strong",
      tint: false,
    },
  },
  {
    name: "Vercel",
    state: {
      base: "zinc",
      theme: "vercel",
      radius: "md",
      density: "compact",
      shadow: "none",
      tint: false,
    },
  },
  {
    name: "X",
    state: {
      base: "neutral",
      theme: "x",
      radius: "full",
      density: "default",
      shadow: "default",
      tint: false,
    },
  },
  {
    name: "Twitter",
    state: {
      base: "slate",
      theme: "twitter",
      radius: "full",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Claude",
    state: {
      base: "stone",
      theme: "claude",
      radius: "lg",
      density: "default",
      shadow: "default",
      tint: true,
    },
  },
  {
    name: "Linear",
    state: {
      base: "zinc",
      theme: "linear",
      radius: "md",
      density: "compact",
      shadow: "strong",
      tint: true,
    },
  },
  {
    name: "Spotify",
    state: {
      base: "neutral",
      theme: "spotify",
      radius: "full",
      density: "comfortable",
      shadow: "default",
      tint: true,
    },
  },
]

export const TOKEN_GROUPS: string[][] = [
  [
    "radius",
    "radius-sm",
    "radius-md",
    "radius-lg",
    "radius-xl",
    "radius-2xl",
    "radius-3xl",
    "radius-4xl",
    "radius-full",
  ],
  ["spacing"],
  ["background", "foreground"],
  ["card", "card-foreground"],
  ["popover", "popover-foreground"],
  ["primary", "primary-foreground"],
  ["secondary", "secondary-foreground"],
  ["muted", "muted-foreground"],
  ["accent", "accent-foreground"],
  ["destructive"],
  ["success", "success-foreground"],
  ["warning", "warning-foreground"],
  ["border", "input", "ring"],
  ["shadow-sm", "shadow", "shadow-md", "shadow-lg"],
]
