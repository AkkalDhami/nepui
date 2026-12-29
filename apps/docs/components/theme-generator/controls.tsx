"use client"

import * as React from "react"
import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  ShuffleIcon,
} from "@phosphor-icons/react"
import { cn } from "cn"
import {
  BASES,
  DENSITIES,
  DEFAULT_BASE,
  PRESETS,
  RADII,
  SCALES,
  SHADOWS,
  THEMES,
  type ThemeState,
} from "@/lib/theme-generator/data"
import { isHex, tokenMap } from "@/lib/theme-generator/generate"
import { Button } from "@/registry/react/button"
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
} from "@/registry/react/color-picker"
import { Switch } from "@/registry/react/switch"

function Choice({
  name,
  value,
  checked,
  onChange,
  className,
  children,
}: {
  name: string
  value: string
  checked: boolean
  onChange: (value: string) => void
  className?: string
  children: React.ReactNode
}) {
  const id = React.useId()
  return (
    <div className={cn("tg-choice", className)}>
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <label htmlFor={id}>{children}</label>
    </div>
  )
}

function Group({
  title,
  value,
  children,
}: {
  title: string
  value?: string
  children: React.ReactNode
}) {
  return (
    <section className="tg-group">
      <h2>
        {title}
        {value ? <span>{value}</span> : null}
      </h2>
      {children}
    </section>
  )
}

export function Controls({
  state,
  onChange,
  onPreset,
  onShuffle,
  onReset,
  onCopy,
  onGetCode,
  copyStatus,
}: {
  state: ThemeState
  onChange: (patch: Partial<ThemeState>) => void
  onPreset: (preset: Omit<ThemeState, "custom">) => void
  onShuffle: () => void
  onReset: () => void
  onCopy: () => void
  onGetCode: () => void
  copyStatus: "idle" | "copied" | "error"
}) {
  const nameOf = <T extends { id: string; name: string }>(
    list: T[],
    id: string
  ) => list.find((x) => x.id === id)?.name ?? id

  const isPreset = (p: Omit<ThemeState, "custom">) =>
    (Object.keys(p) as (keyof typeof p)[]).every((k) => p[k] === state[k])

  return (
    <aside className="tg-rail" aria-label="Theme options">
      <div className="tg-rail-scroll no-scrollbar scroll-fade">
        <Group title="Presets">
          <div className="tg-presets">
            {PRESETS.map((p) => {
              const light = tokenMap(
                { ...p.state, custom: state.custom },
                "light"
              )
              const dark = tokenMap(
                { ...p.state, custom: state.custom },
                "dark"
              )
              return (
                <button
                  key={p.name}
                  type="button"
                  className="tg-preset"
                  aria-pressed={isPreset(p.state)}
                  onClick={() => onPreset(p.state)}
                >
                  <span className="tg-strip">
                    {[light.primary, dark.background, dark.primary].map(
                      (color, index) => (
                        <i key={index} style={{ background: color }} />
                      )
                    )}
                  </span>
                  <b>{p.name}</b>
                </button>
              )
            })}
          </div>
        </Group>

        <Group title="Base color" value={nameOf(BASES, state.base)}>
          <div className="tg-choices tg-cols-3">
            {BASES.map((b) => {
              const a =
                b.id === "default"
                  ? DEFAULT_BASE.light.muted
                  : SCALES[b.id][100]
              const c =
                b.id === "default"
                  ? DEFAULT_BASE.light["muted-foreground"]
                  : SCALES[b.id][500]
              return (
                <Choice
                  key={b.id}
                  name="base"
                  value={b.id}
                  checked={state.base === b.id}
                  onChange={() => onChange({ base: b.id })}
                  className="tg-swatch tg-base-choice"
                >
                  <span
                    className="tg-chip"
                    style={{
                      background: `linear-gradient(135deg, ${a} 50%, ${c} 50%)`,
                    }}
                  />
                  {b.name}
                </Choice>
              )
            })}
          </div>
        </Group>

        <Group
          title="Theme"
          value={
            state.theme === "custom"
              ? state.custom
              : nameOf(THEMES, state.theme)
          }
        >
          <div className="tg-choices tg-colors">
            {THEMES.map((theme) => (
              <Choice
                key={theme.id}
                name="theme"
                value={theme.id}
                checked={state.theme === theme.id}
                onChange={() => onChange({ theme: theme.id })}
                className="tg-color-choice"
              >
                <span className="tg-chip" style={{ background: theme.light }} />
                <span className="tg-sr-only">{theme.name}</span>
              </Choice>
            ))}
          </div>
          <div className="tg-custom">
            <ColorPicker
              className="tg-color-picker"
              value={isHex(state.custom) ? state.custom : "#7c3aed"}
              format="hex"
              aria-label="Custom theme color"
              onValueChange={(value) => {
                if (isHex(value))
                  onChange({ custom: value.toLowerCase(), theme: "custom" })
              }}
            >
              <ColorPickerArea />
              <div className="np-color-picker-row">
                <ColorPickerSlider channel="hue" />
                <ColorPickerEyeDropper />
              </div>
              <div className="np-color-picker-row">
                <ColorPickerSwatch />
                <ColorPickerInput aria-label="Custom theme color hex" />
              </div>
            </ColorPicker>
          </div>
        </Group>

        <Group title="Radius" value={nameOf(RADII, state.radius)}>
          <div className="tg-choices tg-cols-3">
            {RADII.map((r) => (
              <Choice
                key={r.id}
                name="radius"
                value={r.id}
                checked={state.radius === r.id}
                onChange={() => onChange({ radius: r.id })}
              >
                <span
                  className="tg-glyph"
                  style={{ borderTopLeftRadius: Math.min(r.glyph, 12) }}
                />
                {r.name}
              </Choice>
            ))}
          </div>
        </Group>

        <Group title="Density" value={nameOf(DENSITIES, state.density)}>
          <div className="tg-choices tg-cols-3">
            {DENSITIES.map((d) => (
              <Choice
                key={d.id}
                name="density"
                value={d.id}
                checked={state.density === d.id}
                onChange={() => onChange({ density: d.id })}
              >
                {d.name}
              </Choice>
            ))}
          </div>
        </Group>

        <Group title="Shadows" value={nameOf(SHADOWS, state.shadow)}>
          <div className="tg-choices tg-cols-3">
            {SHADOWS.map((s) => (
              <Choice
                key={s.id}
                name="shadow"
                value={s.id}
                checked={state.shadow === s.id}
                onChange={() => onChange({ shadow: s.id })}
              >
                {s.name}
              </Choice>
            ))}
          </div>
        </Group>

        <section className="tg-group">
          <label className="tg-switch">
            <span>
              Tint surfaces
              <small>
                Mix a little of the theme into secondary, muted and accent.
              </small>
            </span>
            <Switch
              checked={state.tint}
              disabled={state.theme === "default"}
              onCheckedChange={(checked) => onChange({ tint: checked })}
            />
          </label>
        </section>
      </div>

      <div className="tg-rail-footer">
        <div
          className="tg-rail-actions"
          role="group"
          aria-label="Theme actions"
        >
          <Button type="button" size="sm" variant="outline" onClick={onShuffle}>
            <ShuffleIcon aria-hidden />
            Shuffle
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onReset}>
            <ArrowCounterClockwiseIcon aria-hidden />
            Reset
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onCopy}>
            {copyStatus === "copied" ? (
              <CheckIcon aria-hidden />
            ) : (
              <CopyIcon aria-hidden />
            )}
            {copyStatus === "copied" ? "Copied" : "Copy tokens.css"}
          </Button>
          <Button type="button" size="sm" onClick={onGetCode}>
            <CodeIcon aria-hidden />
            Get code
          </Button>
        </div>
        <div className="tg-rail-meta">
          <span className="tg-rail-note">Saved in the URL</span>
          <span
            className="tg-copy-status"
            data-state={copyStatus}
            role="status"
          >
            {copyStatus === "copied"
              ? "tokens.css copied"
              : copyStatus === "error"
                ? "Clipboard blocked"
                : ""}
          </span>
        </div>
      </div>
    </aside>
  )
}
