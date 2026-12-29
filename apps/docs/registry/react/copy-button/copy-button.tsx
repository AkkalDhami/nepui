"use client"

import * as React from "react"
import { Button, ButtonSize, ButtonVariant } from "@/registry/react/button"
import { IconSwap, IconSwapItem } from "@/registry/react/icon-swap"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { cn } from "cn"

import "./copy-button.css"

function CopyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function ErrorIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 4.75v3.5M8 11h.01"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

type CopyTarget = string | React.RefObject<HTMLElement | null>
type CopyValue = string | (() => string)

function resolveText(value?: CopyValue, target?: CopyTarget): string | null {
  if (typeof value === "function") return value()
  if (value != null) return value

  if (target) {
    const element =
      typeof target === "string"
        ? document.querySelector<HTMLElement>(target)
        : target.current

    if (!element) return null

    if (
      element instanceof HTMLInputElement ||
      element instanceof HTMLTextAreaElement
    ) {
      return element.value
    }

    return element.textContent
  }

  return null
}

export interface CopyButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value" | "onCopy"
> {
  /** Text to copy, or a function that returns it at click time. */
  value?: CopyValue
  /** Element to copy from: a ref or a CSS selector. Ignored if `value` is set. */
  target?: CopyTarget
  copiedText?: string
  failedText?: string
  /** How long the copied state stays visible, in ms. */
  timeout?: number
  variant?: ButtonVariant
  size?: ButtonSize
  onCopy?: (text: string) => void
  onCopyError?: (text: string) => void
}

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      target,
      children,
      copiedText = "Copied",
      failedText = "Copy failed",
      timeout = 2000,
      variant = "outline",
      size = "default",
      className,
      onClick,
      onCopy,
      onCopyError,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const { copied, error, copy } = useCopyToClipboard(timeout)
    const [feedback, setFeedback] = React.useState<string | null>(null)
    const lastMessage = React.useRef("")
    const feedbackTimer = React.useRef<ReturnType<typeof setTimeout> | null>(
      null
    )

    React.useEffect(
      () => () => {
        if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
      },
      []
    )

    const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented) return

      const text = resolveText(value, target)
      if (!text) return

      const ok = await copy(text)
      const message = ok ? copiedText : failedText

      setFeedback(
        message === lastMessage.current ? `${message}\u00A0` : message
      )
      lastMessage.current = message

      if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
      feedbackTimer.current = setTimeout(() => setFeedback(null), timeout)

      if (ok) onCopy?.(text)
      else onCopyError?.(text)
    }

    const label =
      ariaLabel ??
      (typeof children === "string" ? children : "Copy to clipboard")

    return (
      <>
        <Button
          ref={ref}
          type="button"
          variant={variant}
          size={children == null && size === "default" ? "icon" : size}
          data-size={children == null ? size : undefined}
          data-np-icon-only={children == null ? "" : undefined}
          className={cn("np-copy-button", className)}
          data-copied={copied ? "" : undefined}
          data-failed={error ? "" : undefined}
          aria-label={copied ? copiedText : error ? failedText : label}
          onClick={handleClick}
          {...props}
        >
          <IconSwap>
            {copied ? (
              <IconSwapItem key="copied">
                <CheckIcon />
              </IconSwapItem>
            ) : error ? (
              <IconSwapItem key="failed">
                <ErrorIcon />
              </IconSwapItem>
            ) : (
              <IconSwapItem key="copy">
                <CopyIcon />
              </IconSwapItem>
            )}
          </IconSwap>

          {children != null && (
            <IconSwap>
              {copied ? (
                <IconSwapItem key="copied">{copiedText}</IconSwapItem>
              ) : error ? (
                <IconSwapItem key="failed">{failedText}</IconSwapItem>
              ) : (
                <IconSwapItem key="copy">{children}</IconSwapItem>
              )}
            </IconSwap>
          )}
        </Button>

        <span
          className="np-copy-status"
          data-failed={error ? "" : undefined}
          role="status"
          aria-atomic="true"
        >
          {feedback}
        </span>
      </>
    )
  }
)

CopyButton.displayName = "CopyButton"
