"use client"

import { useCallback, useEffect, useRef, useState } from "react"

/**
 * Copies text to the clipboard and exposes transient success and failure flags.
 */
export function useCopyToClipboard(resetAfterMs = 1500) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const copy = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopied(true)
        setError(false)

        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => {
          setCopied(false)
          setError(false)
        }, resetAfterMs)
        return true
      } catch {
        setCopied(false)
        setError(true)

        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => setError(false), resetAfterMs)
        return false
      }
    },
    [resetAfterMs]
  )

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    },
    []
  )

  return { copied, error, copy }
}
