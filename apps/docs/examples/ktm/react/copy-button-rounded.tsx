"use client"

import { CopyButton } from "@/registry/react/copy-button"

export default function CopyButtonRounded() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      <CopyButton
        value="npx nepui@latest add copy-button"
        className="rounded-full"
      >
        Copy command
      </CopyButton>

      <CopyButton
        value="npm install"
        variant="outline"
        className="rounded-full"
        aria-label="Copy npm install command"
      />

      <CopyButton
        value="npm install"
        variant="secondary"
        className="rounded-full"
        aria-label="Copy npm install command with secondary style"
      />
    </div>
  )
}
