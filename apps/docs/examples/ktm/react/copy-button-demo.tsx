"use client"

import { useRef } from "react"

import { CopyButton } from "@/registry/react/copy-button"

export default function CopyButtonDemo() {
  const installCommand = useRef<HTMLPreElement>(null)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        width: "100%",
        maxWidth: "32rem",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <CopyButton value="npx nepui@latest add copy-button" variant="outline">
          Copy
        </CopyButton>

        <CopyButton value="npm install" aria-label="Copy npm install command" />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <pre
          ref={installCommand}
          style={{
            flex: "1 1 12rem",
            margin: 0,
            padding: "0.75rem 1rem",
            border: "1px solid var(--np-border)",
            borderRadius: "var(--np-radius-md)",
            background: "var(--np-muted)",
          }}
        >
          <code>npm install</code>
        </pre>

        <CopyButton
          target={installCommand}
          aria-label="Copy code from the install command"
        />
      </div>
    </div>
  )
}
