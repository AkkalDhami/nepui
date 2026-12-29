"use client"

import * as React from "react"
import { createParser, useQueryState } from "nuqs"
import { Button } from "@/registry/react/button"
import {
  DEFAULT_STATE,
  BASES,
  RADII,
  DENSITIES,
  SHADOWS,
  THEMES,
  type Mode,
  type ThemeState,
} from "@/lib/theme-generator/data"
import {
  decodePreset,
  encodePreset,
  fullCss,
} from "@/lib/theme-generator/generate"
import { Controls } from "./controls"
import { Output } from "./output"
import { Preview } from "./preview"
import "./theme-generator.css"

const STORAGE_KEY = "nepui-create"
const presetParser = createParser<ThemeState>({
  parse: (value) => decodePreset(value, DEFAULT_STATE),
  serialize: (state) => encodePreset(state),
  eq: (a, b) => encodePreset(a) === encodePreset(b),
})
  .withDefault(DEFAULT_STATE)
  .withOptions({ history: "replace", shallow: true, clearOnDefault: false })

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

export function ThemeGenerator() {
  const [state, setState] = useQueryState("preset", presetParser)
  const [view, setView] = React.useState<Mode | "split">("dark")
  const [codeOpen, setCodeOpen] = React.useState(false)
  const [copyStatus, setCopyStatus] = React.useState<
    "idle" | "copied" | "error"
  >("idle")
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  React.useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("preset")
    const decoded = param ? decodePreset(param, DEFAULT_STATE) : null
    if (param && decoded) {
      if (param.startsWith("np1.")) void setState(decoded)
      return
    }

    let saved = DEFAULT_STATE
    try {
      saved =
        decodePreset(localStorage.getItem(STORAGE_KEY) ?? "", DEFAULT_STATE) ??
        DEFAULT_STATE
    } catch {
      // Storage can be unavailable in privacy-restricted browser contexts.
    }
    void setState(saved)
  }, [setState])

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, encodePreset(state))
    } catch {
      // Storage can be unavailable in privacy-restricted browser contexts.
    }
  }, [state])

  React.useEffect(() => () => clearTimeout(copyTimer.current), [])

  const patch = (next: Partial<ThemeState>) =>
    setState((s) => ({ ...s, ...next }))
  const modes: Mode[] = view === "split" ? ["light", "dark"] : [view]

  const copyCss = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(fullCss(state))
      setCopyStatus("copied")
    } catch {
      setCopyStatus("error")
    }
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2400)
  }

  return (
    <div className="tg-root">
      <div className="tg-shell">
        <Controls
          state={state}
          onChange={patch}
          onPreset={(p) => setState((s) => ({ ...p, custom: s.custom }))}
          onShuffle={() =>
            setState((s) => ({
              ...s,
              base: pick(BASES).id,
              theme: pick(THEMES.filter((t) => t.id !== "default")).id,
              radius: pick(RADII).id,
              density: Math.random() < 0.6 ? "default" : pick(DENSITIES).id,
              shadow: Math.random() < 0.6 ? "default" : pick(SHADOWS).id,
              tint: Math.random() < 0.5,
            }))
          }
          onReset={() =>
            setState((s) => ({ ...DEFAULT_STATE, custom: s.custom }))
          }
          onCopy={copyCss}
          onGetCode={() => setCodeOpen(true)}
          copyStatus={copyStatus}
        />
        <main className="tg-stage">
          <div className="tg-bar">
            <h2>Preview</h2>
            <div className="tg-seg" role="group" aria-label="Preview mode">
              {(["light", "dark", "split"] as const).map((m) => (
                <Button
                  key={m}
                  size="sm"
                  variant={view === m ? "secondary" : "ghost"}
                  aria-pressed={view === m}
                  onClick={() => setView(m)}
                >
                  {m[0].toUpperCase() + m.slice(1)}
                </Button>
              ))}
            </div>
          </div>
          <div
            className="tg-previews"
            data-split={view === "split" ? "" : undefined}
          >
            {modes.map((m) => (
              <Preview key={m} state={state} mode={m} />
            ))}
          </div>
          <Output
            state={state}
            onApply={setState}
            open={codeOpen}
            onOpenChange={setCodeOpen}
          />
        </main>
      </div>
    </div>
  )
}
