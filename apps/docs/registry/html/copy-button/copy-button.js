;(function () {
  const SELECTOR = ".np-copy-button, [data-np-copy-button]"
  const DEFAULT_TIMEOUT = 2000
  const DEFAULT_COPIED_TEXT = "Copied"

  const COPY_ICON = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`

  const CHECK_ICON = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`

  const ERROR_ICON = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
      <path d="M8 4.75v3.5M8 11h.01" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
    </svg>`

  const timers = new WeakMap()
  const statuses = new WeakMap()
  const accessibleLabels = new WeakMap()
  let lastMessage = ""

  const el = (tag, attrs = {}, html) => {
    const node = document.createElement(tag)
    for (const [key, value] of Object.entries(attrs)) {
      node.setAttribute(key, value)
    }
    if (html != null) node.innerHTML = html
    return node
  }

  const makeSwapItem = (state, html, active = false) => {
    const item = el("span", {
      "data-np-icon-swap-item": "",
      "data-copy-state": state,
    })
    if (html != null) item.innerHTML = html
    if (active) item.setAttribute("data-active", "")
    return item
  }

  const setActiveState = (button, state) => {
    button.querySelectorAll("[data-np-icon-swap-item]").forEach((item) => {
      item.toggleAttribute("data-active", item.dataset.copyState === state)
    })
  }

  /* Build icon + label markup once */
  const enhance = (button) => {
    if (button.hasAttribute("data-np-ready")) return

    const label = button.textContent.trim()
    const copiedText = button.dataset.copiedText || DEFAULT_COPIED_TEXT

    button.textContent = ""

    const icons = el("span", { "data-np-icon-swap": "" })
    icons.append(
      makeSwapItem("idle", COPY_ICON, true),
      makeSwapItem("copied", CHECK_ICON),
      makeSwapItem("failed", ERROR_ICON)
    )
    button.append(icons)

    if (label) {
      const labels = el("span", { "data-np-icon-swap": "" })
      const copyLabel = makeSwapItem("idle", null, true)
      const copiedLabel = makeSwapItem("copied")
      const failedLabel = makeSwapItem("failed")

      copyLabel.textContent = label
      copiedLabel.textContent = copiedText
      failedLabel.textContent = button.dataset.failedText || "Copy failed"
      labels.append(copyLabel, copiedLabel, failedLabel)
      button.append(labels)
    }

    setActiveState(button, "idle")

    const accessibleLabel =
      button.getAttribute("aria-label") || label || "Copy to clipboard"
    accessibleLabels.set(button, accessibleLabel)
    if (!button.hasAttribute("aria-label")) {
      button.setAttribute("aria-label", accessibleLabel)
    }
    if (!label) button.setAttribute("data-np-icon-only", "")

    const status = el("span", {
      class: "np-copy-status",
      role: "status",
      "aria-atomic": "true",
    })
    button.ownerDocument.body.append(status)
    statuses.set(button, status)
    button.setAttribute("data-np-ready", "")
  }

  const getText = (button, commandTarget) => {
    if (!commandTarget && button.dataset.copy != null)
      return button.dataset.copy

    const target = commandTarget || button.dataset.copyTarget
    if (!target) return null

    const element =
      typeof target === "string" ? document.querySelector(target) : target
    if (!element) return null

    return element.matches("input, textarea")
      ? element.value
      : element.innerText.trim()
  }

  const writeText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text)
        return
      } catch {
        // Permission can be denied even in a secure context; try the legacy path.
      }
    }

    // Fallback for insecure contexts (http, file://) and denied clipboard access.
    const active = document.activeElement
    const selection = document.getSelection()
    const previousRange =
      selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null

    const textarea = el("textarea")
    textarea.value = text
    // Keep it off-screen but focusable/selectable (display:none or
    // visibility:hidden makes selection fail in some engines).
    textarea.setAttribute("readonly", "")
    textarea.setAttribute("aria-hidden", "true")
    textarea.style.cssText =
      "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none"
    document.body.append(textarea)

    let ok = false
    try {
      textarea.focus({ preventScroll: true })
      // select() is a no-op on iOS Safari; setSelectionRange is required.
      textarea.select()
      textarea.setSelectionRange(0, text.length)
      ok = document.execCommand("copy")
    } finally {
      textarea.remove()
      // Restore whatever the user had focused/selected.
      if (active && typeof active.focus === "function") {
        active.focus({ preventScroll: true })
      }
      if (selection && previousRange) {
        selection.removeAllRanges()
        selection.addRange(previousRange)
      }
    }

    if (!ok) throw new Error("Copy failed")
  }

  const report = (button, ok) => {
    clearTimeout(timers.get(button))
    button.removeAttribute("data-copied")
    button.removeAttribute("data-failed")

    const status = statuses.get(button)
    const message = ok
      ? button.dataset.copiedText || DEFAULT_COPIED_TEXT
      : button.dataset.failedText || "Copy failed"
    const announcement = message === lastMessage ? `${message}\u00A0` : message
    lastMessage = message

    button.setAttribute(ok ? "data-copied" : "data-failed", "")
    button.setAttribute("aria-label", message)
    setActiveState(button, ok ? "copied" : "failed")
    if (status) {
      status.toggleAttribute("data-failed", !ok)
      status.textContent = announcement
    }

    timers.set(
      button,
      setTimeout(
        () => {
          button.removeAttribute("data-copied")
          button.removeAttribute("data-failed")
          setActiveState(button, "idle")
          const accessibleLabel = accessibleLabels.get(button)
          if (accessibleLabel) {
            button.setAttribute("aria-label", accessibleLabel)
          }
          if (!status) return
          status.removeAttribute("data-failed")
          status.textContent = ""
        },
        Number(button.dataset.copyTimeout) || DEFAULT_TIMEOUT
      )
    )
  }

  const copy = async (button, commandTarget) => {
    const text = getText(button, commandTarget)
    if (!text || !String(text).trim()) return

    try {
      await writeText(String(text).trim())
    } catch {
      report(button, false)
      button.dispatchEvent(
        new CustomEvent("np-copy-error", { bubbles: true, detail: { text } })
      )
      return
    }

    report(button, true)
    button.dispatchEvent(
      new CustomEvent("np-copy", { bubbles: true, detail: { text } })
    )
  }

  const init = (root = document) => {
    root.querySelectorAll(SELECTOR).forEach(enhance)
  }

  document.addEventListener(
    "command",
    (event) => {
      if (!event.command || !event.command.startsWith("--copy")) return
      const button =
        event.source instanceof Element ? event.source.closest(SELECTOR) : null
      if (!button || button.disabled) return
      if (button.getAttribute("aria-disabled") === "true") return

      enhance(button)
      copy(button, event.target)
    },
    true
  )

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return

    const button = event.target.closest(SELECTOR)

    if (!button || button.disabled) return
    if (button.getAttribute("aria-disabled") === "true") return
    if (
      "commandForElement" in HTMLButtonElement.prototype &&
      button.hasAttribute("command")
    )
      return

    enhance(button)
    copy(button)
  })

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init())
  } else {
    init()
  }

  window.npCopyButton = { init }
})()
