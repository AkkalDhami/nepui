import { describe, expect, it } from "vitest"
import { DEFAULT_STATE, PRESETS, THEMES, type ThemeState } from "./data"
import { decodePreset, encodePreset, fullCss, tokenMap } from "./generate"

const presetStates: ThemeState[] = [
  DEFAULT_STATE,
  ...PRESETS.map((preset) => ({ ...DEFAULT_STATE, ...preset.state })),
  ...THEMES.map((theme) => ({ ...DEFAULT_STATE, theme: theme.id })),
  ...["#000000", "#ffffff", "#ff0000", "#7c3aed"].map((custom) => ({
    ...DEFAULT_STATE,
    theme: "custom" as const,
    custom,
  })),
]

describe("preset codec", () => {
  it("keeps known compact codes stable", () => {
    expect(encodePreset(DEFAULT_STATE)).toBe("n3HremVE")
    expect(encodePreset({ ...DEFAULT_STATE, ...PRESETS[1].state })).toBe(
      "nCxwo9Pg"
    )
    expect(encodePreset({ ...DEFAULT_STATE, ...PRESETS[2].state })).toBe(
      "nCtG8uEM"
    )
  })

  it.each(presetStates)("round-trips $theme with base $base", (state) => {
    const code = encodePreset(state)

    expect(code).toMatch(/^n[0-9A-Za-z]+$/)
    expect(code.length).toBeLessThanOrEqual(9)
    expect(decodePreset(code, DEFAULT_STATE)).toEqual(state)
  })

  it("decodes legacy codes and re-encodes them canonically", () => {
    const legacy = decodePreset(
      "np1.default.default.lg.default.default.0",
      DEFAULT_STATE
    )

    expect(legacy).toEqual(DEFAULT_STATE)
    expect(legacy && encodePreset(legacy)).toBe("n3HremVE")
  })

  it.each(["", "n", "nINVALID", "n!!!!!!!!", "x3HremVE", "np1.bad"])(
    "rejects invalid code %s",
    (code) => {
      expect(decodePreset(code, DEFAULT_STATE)).toBeNull()
    }
  )
})

describe("token generation", () => {
  it("generates complete light, dark, and OS dark token blocks", () => {
    const ocean = { ...DEFAULT_STATE, ...PRESETS[1].state }
    const css = fullCss(ocean)

    expect(css).toContain(":root {")
    expect(css).toContain('[data-theme="dark"]')
    expect(css).toContain("@media (prefers-color-scheme: dark)")
    expect(css).toContain("--np-primary: #2563eb;")
    expect(css).toContain("--np-primary-foreground: #ffffff;")
  })

  it("uses readable primary foregrounds in both modes", () => {
    for (const theme of THEMES) {
      const state = { ...DEFAULT_STATE, theme: theme.id }
      expect(tokenMap(state, "light")["primary-foreground"]).toMatch(
        /^#(?:ffffff|0a0a0a)$/
      )
      expect(tokenMap(state, "dark")["primary-foreground"]).toMatch(
        /^#(?:ffffff|0a0a0a|000000)$/
      )
    }
  })
})
