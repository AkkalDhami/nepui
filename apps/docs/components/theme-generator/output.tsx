"use client"

import * as React from "react"
import { CodeIcon, DownloadSimpleIcon } from "@phosphor-icons/react"
import { Button } from "@/registry/react/button"
import { CopyButton } from "@/registry/react/copy-button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/react/dialog"
import type { ThemeState } from "@/lib/theme-generator/data"
import {
  decodePreset,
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
import { getIconForLanguageExtension } from "../icons"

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
  onApply,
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
  const [draft, setDraft] = React.useState<string | null>(null)
  const presetFormId = React.useId()
  const presetHelpId = React.useId()
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  const css = tab === "tokens.css" ? fullCss(state) : overridesCss(state)
  const code = encodePreset(state)
  const command = `npx nepui@latest init --target ${target} --preset ${code}`
  const destination = targets[target]

  const lines = useHighlightedCode(css, "css")

  const say = (text: string) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(""), 2400)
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
    if (!next) setDraft(null)
    onOpenChange(next)
  }

  const applyCode = () => {
    const next = decodePreset(draft ?? code, state)
    if (!next) return say("That code is not valid.")
    onApply(next)
    setDraft(null)
    say("Applied")
  }

  React.useEffect(() => () => clearTimeout(timer.current), [])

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
        <DialogContent className="tg-code-dialog">
          <DialogHeader className="tg-code-dialog-header">
            <div className="tg-code-title-row">
              <span className="tg-code-mark" aria-hidden="true">
                <TerminalIcon />
              </span>
              <div>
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
            <div className="tg-section-heading">
              <span className="tg-step" aria-hidden="true">
                1
              </span>
              <div>
                <h2 id="tg-target-title">Choose your target</h2>
                <p>The preset works with either registry.</p>
              </div>
            </div>

            <Tabs
              className="tg-target-tabs"
              value={target}
              onValueChange={(value) => setTarget(value as Target)}
            >
              <TabsList variant="line" aria-label="Installation target">
                <TabsTrigger value="react">React</TabsTrigger>
                <TabsTrigger value="html">HTML</TabsTrigger>
              </TabsList>
              <TabsContent value="react">
                <div className="tg-target-panel">
                  <p>{targets.react.description}</p>
                  <code>src/{targets.react.path}</code>
                </div>
              </TabsContent>
              <TabsContent value="html">
                <div className="tg-target-panel">
                  <p>{targets.html.description}</p>
                  <code>src/{targets.html.path}</code>
                </div>
              </TabsContent>
            </Tabs>

            <div className="tg-terminal">
              <div className="tg-terminal-bar">
                <span className="tg-terminal-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Terminal</span>
                <CopyButton
                  value={command}
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Copy install command"
                  autoFocus
                />
              </div>
              <pre
                tabIndex={0}
                role="region"
                aria-label={`${destination.label} install command`}
              >
                <code>
                  <span aria-hidden="true">$</span> {command}
                </code>
              </pre>
            </div>

            <div className="tg-file-destination">
              <span>Token file</span>
              <code>src/{destination.path}</code>
              <small>Created alongside nepui.json.</small>
            </div>
          </section>

          <form
            id={presetFormId}
            className="tg-preset-form"
            onSubmit={(event) => {
              event.preventDefault()
              applyCode()
            }}
          >
            <div className="tg-section-heading">
              <span className="tg-step" aria-hidden="true">
                2
              </span>
              <div>
                <h2>Reuse or apply a preset</h2>
                <p>Share the compact code without embedding any CSS.</p>
              </div>
            </div>

            <div className="tg-dialog-field">
              <label className="tg-dialog-label" htmlFor="tg-preset-code">
                Preset code
              </label>
              <div className="tg-commandbox">
                <input
                  id="tg-preset-code"
                  value={draft ?? code}
                  onChange={(event) => setDraft(event.target.value)}
                  spellCheck={false}
                  aria-describedby={presetHelpId}
                />
                <CopyButton
                  value={draft ?? code}
                  size="sm"
                  aria-label="Copy preset code"
                >
                  Copy code
                </CopyButton>
              </div>
              <p className="tg-dialog-help" id={presetHelpId}>
                Paste another preset code here and choose Apply code to preview
                it in your theme generator.
              </p>
            </div>
          </form>

          <span className="tg-msg tg-dialog-message" role="status">
            {message}
          </span>

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => download(css, "tokens.css")}
            >
              <DownloadSimpleIcon aria-hidden />
              Download CSS
            </Button>
            <Button type="submit" form={presetFormId} variant="outline">
              Apply code
            </Button>
            <DialogClose render={<Button />}>Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
