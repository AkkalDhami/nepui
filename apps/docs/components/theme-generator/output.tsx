"use client"

import * as React from "react"
import { CodeIcon, DownloadSimpleIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { ThemeState } from "@/lib/theme-generator/data"
import {
  encodePreset,
  fullCss,
  overridesCss,
} from "@/lib/theme-generator/generate"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/react/tabs"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/react/code-block"
import { LanguageIcons, getIconForLanguageExtension } from "@/components/icons"
import PackageManagerTabs from "@/components/docs/package-manager-tabs"

function download(value: string, filename: string) {
  const url = URL.createObjectURL(new Blob([value], { type: "text/css" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

const targets = {
  react: {
    label: "React",
    path: "components/nepui/tokens.css",
    description: "Base UI components with React and TypeScript.",
  },
  html: {
    label: "HTML",
    path: "styles/tokens.css",
    description: "Framework-free HTML, CSS, and JavaScript components.",
  },
} as const

type Target = keyof typeof targets

function TerminalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 7 5 5-5 5M13 17h6" />
    </svg>
  )
}

export function Output({
  state,
  open,
  onOpenChange,
}: {
  state: ThemeState
  onApply: (next: ThemeState) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [tab, setTab] = React.useState<"tokens.css" | "overrides">("tokens.css")
  const [target, setTarget] = React.useState<Target>("react")
  const [message, setMessage] = React.useState("")

  const css = tab === "tokens.css" ? fullCss(state) : overridesCss(state)
  const code = encodePreset(state)
  const command = `npx nepui@latest init --target ${target} --preset ${code}`

  const lines = useHighlightedCode(css, "css")

  const say = (text: string) => {
    setMessage(text)
  }

  const copy = async (value: string) => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(value)
      say("Copied")
    } catch {
      say("Copy is blocked here. Select the text and press Ctrl+C.")
    }
  }

  const changeOpen = (next: boolean) => {
    onOpenChange(next)
  }

  return (
    <section className="tg-out" aria-label="Generated tokens">
      <div className="tg-out-head">
        <Tabs
          className="tg-out-tabs"
          defaultValue="tokens.css"
          onValueChange={(value) => setTab(value as "tokens.css" | "overrides")}
        >
          <TabsList variant="line">
            <TabsTrigger value="tokens.css">Tokens</TabsTrigger>
            <TabsTrigger value="overrides">Overrides</TabsTrigger>
          </TabsList>
          <TabsContent value="tokens.css">
            <p className="tg-note">Replace your tokens.css with this file.</p>
          </TabsContent>
          <TabsContent value="overrides">
            <p className="tg-note">
              Only the values that differ from the default theme. Load it after
              tokens.css.
            </p>
          </TabsContent>
        </Tabs>

        <div className="tg-inline">
          <span className="tg-msg" role="status">
            {message}
          </span>
          <Button size="sm" variant="outline" onClick={() => copy(css)}>
            Copy
          </Button>
        </div>
      </div>

      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>
            {getIconForLanguageExtension("css")}
            {tab === "tokens.css" ? "tokens.css" : "token-overrides.css"}
          </CodeBlockTitle>
          <CodeBlockActions>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Download"
              onClick={() =>
                download(
                  css,
                  tab === "tokens.css" ? "tokens.css" : "token-overrides.css"
                )
              }
            >
              <DownloadSimpleIcon />
            </Button>
            <CodeBlockCopyButton size={"icon"} value={css} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent
          lineNumbers
          style={
            {
              "--np-code-block-max-height": "26rem",
              fontFamily: "var(--font-mono)",
            } as React.CSSProperties
          }
        >
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>

      <div className="tg-out-footer">
        <p>Install this exact theme with the nepui CLI.</p>
        <Button onClick={() => changeOpen(true)}>
          <CodeIcon aria-hidden />
          Get code
        </Button>
      </div>

      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader className="tg-code-dialog-header">
            <div className="tg-code-title-row">
              <span className="tg-code-mark" aria-hidden="true">
                <TerminalIcon />
              </span>
              <div className="space-y-1">
                <DialogTitle render={<h1 />}>Install your theme</DialogTitle>
                <DialogDescription>
                  Add this exact look to your project with the nepui CLI.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <section
            className="tg-install-section"
            aria-labelledby="tg-target-title"
          >
            <div
              className="grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Installation target"
            >
              {(Object.keys(targets) as Target[]).map((key) => {
                const item = targets[key]
                const active = target === key
                return (
                  <label
                    key={key}
                    data-checked={active || undefined}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-3 text-left transition-colors",
                      "hover:bg-muted/50 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                      active
                        ? "border-primary/40 bg-primary/5 ring-1 ring-primary/30"
                        : "border-border"
                    )}
                  >
                    <input
                      type="radio"
                      name="tg-target"
                      value={key}
                      checked={active}
                      onChange={() => setTarget(key)}
                      className="sr-only"
                    />
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background [&_svg]:size-4">
                      {key === "react" ? (
                        <LanguageIcons.tsx />
                      ) : (
                        <LanguageIcons.html />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {item.description}
                      </span>
                      <code className="mt-1 block truncate font-mono text-[0.6875rem] text-muted-foreground">
                        src/{item.path}
                      </code>
                    </span>
                  </label>
                )
              })}
            </div>

            <PackageManagerTabs command={command} className="border-border" />
          </section>

          <span className="tg-msg tg-dialog-message" role="status">
            {message}
          </span>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => download(css, "tokens.css")}
            >
              <DownloadSimpleIcon aria-hidden />
              Download CSS
            </Button>
            <DialogClose render={<Button />}>Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
