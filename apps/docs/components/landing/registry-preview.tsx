"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState, type ComponentType } from "react"
import { CopyButton } from "@/registry/react/copy-button"

type ExampleLoader = () => Promise<{ default: ComponentType }>

const exampleLoaders: Record<string, ExampleLoader> = {
  "accordion-demo": () => import("@/examples/ktm/react/accordion-demo"),
  "alert-demo": () => import("@/examples/ktm/react/alert-demo"),
  "alert-dialog-demo": () => import("@/examples/ktm/react/alert-dialog-demo"),
  "aspect-ratio-demo": () => import("@/examples/ktm/react/aspect-ratio-demo"),
  "attachment-demo": () => import("@/examples/ktm/react/attachment-demo"),
  "aurora-demo": () => import("@/examples/ktm/react/aurora-demo"),
  "avatar-demo": () => import("@/examples/ktm/react/avatar-demo"),
  "badge-demo": () => import("@/examples/ktm/react/badge-demo"),
  "breadcrumb-demo": () => import("@/examples/ktm/react/breadcrumb-demo"),
  "bubble-demo": () => import("@/examples/ktm/react/bubble-demo"),
  "button-demo": () => import("@/examples/ktm/react/button-demo"),
  "button-group-demo": () => import("@/examples/ktm/react/button-group-demo"),
  "calendar-demo": () => import("@/examples/ktm/react/calendar-demo"),
  "card-demo": () => import("@/examples/ktm/react/card-demo"),
  "carousel-demo": () => import("@/examples/ktm/react/carousel-demo"),
  "checkbox-demo": () => import("@/examples/ktm/react/checkbox-demo"),
  "checkbox-group-demo": () =>
    import("@/examples/ktm/react/checkbox-group-demo"),
  "code-block-demo": () => import("@/examples/ktm/react/code-block-demo"),
  "collapsible-demo": () => import("@/examples/ktm/react/collapsible-demo"),
  "color-picker-demo": () => import("@/examples/ktm/react/color-picker-demo"),
  "combobox-demo": () => import("@/examples/ktm/react/combobox-demo"),
  "command-demo": () => import("@/examples/ktm/react/command-demo"),
  "context-menu-demo": () => import("@/examples/ktm/react/context-menu-demo"),
  "date-picker-demo": () => import("@/examples/ktm/react/date-picker-demo"),
  "dialog-demo": () => import("@/examples/ktm/react/dialog-demo"),
  "drawer-demo": () => import("@/examples/ktm/react/drawer-demo"),
  "empty-demo": () => import("@/examples/ktm/react/empty-demo"),
  "field-demo": () => import("@/examples/ktm/react/field-demo"),
  "file-input-demo": () => import("@/examples/ktm/react/file-input-demo"),
  "gradient-text-demo": () => import("@/examples/ktm/react/gradient-text-demo"),
  "group-demo": () => import("@/examples/ktm/react/group-demo"),
  "highlight-text-demo": () =>
    import("@/examples/ktm/react/highlight-text-demo"),
  "hover-card-demo": () => import("@/examples/ktm/react/hover-card-demo"),
  "icon-swap-demo": () => import("@/examples/ktm/react/icon-swap-demo"),
  "input-demo": () => import("@/examples/ktm/react/input-demo"),
  "input-group-demo": () => import("@/examples/ktm/react/input-group-demo"),
  "item-demo": () => import("@/examples/ktm/react/item-demo"),
  "kbd-demo": () => import("@/examples/ktm/react/kbd-demo"),
  "label-demo": () => import("@/examples/ktm/react/label-demo"),
  "list-demo": () => import("@/examples/ktm/react/list-demo"),
  "marker-demo": () => import("@/examples/ktm/react/marker-demo"),
  "menu-demo": () => import("@/examples/ktm/react/menu-demo"),
  "menubar-demo": () => import("@/examples/ktm/react/menubar-demo"),
  "message-demo": () => import("@/examples/ktm/react/message-demo"),
  "meter-demo": () => import("@/examples/ktm/react/meter-demo"),
  "navigation-menu-demo": () =>
    import("@/examples/ktm/react/navigation-menu-demo"),
  "number-input-demo": () => import("@/examples/ktm/react/number-input-demo"),
  "otp-field-demo": () => import("@/examples/ktm/react/otp-field-demo"),
  "pagination-demo": () => import("@/examples/ktm/react/pagination-demo"),
  "password-input-demo": () =>
    import("@/examples/ktm/react/password-input-demo"),
  "popover-demo": () => import("@/examples/ktm/react/popover-demo"),
  "progress-demo": () => import("@/examples/ktm/react/progress-demo"),
  "radio-group-demo": () => import("@/examples/ktm/react/radio-group-demo"),
  "rating-demo": () => import("@/examples/ktm/react/rating-demo"),
  "resizable-demo": () => import("@/examples/ktm/react/resizable-demo"),
  "scroll-area-demo": () => import("@/examples/ktm/react/scroll-area-demo"),
  "select-demo": () => import("@/examples/ktm/react/select-demo"),
  "separator-demo": () => import("@/examples/ktm/react/separator-demo"),
  "sheet-demo": () => import("@/examples/ktm/react/sheet-demo"),
  "skeleton-demo": () => import("@/examples/ktm/react/skeleton-demo"),
  "slider-demo": () => import("@/examples/ktm/react/slider-demo"),
  "spinner-demo": () => import("@/examples/ktm/react/spinner-demo"),
  "steps-demo": () => import("@/examples/ktm/react/steps-demo"),
  "switch-demo": () => import("@/examples/ktm/react/switch-demo"),
  "table-demo": () => import("@/examples/ktm/react/table-demo"),
  "tabs-demo": () => import("@/examples/ktm/react/tabs-demo"),
  "textarea-demo": () => import("@/examples/ktm/react/textarea-demo"),
  "timeline-demo": () => import("@/examples/ktm/react/timeline-demo"),
  "toast-demo": () => import("@/examples/ktm/react/toast-demo"),
  "toggle-demo": () => import("@/examples/ktm/react/toggle-demo"),
  "toggle-group-demo": () => import("@/examples/ktm/react/toggle-group-demo"),
  "tooltip-demo": () => import("@/examples/ktm/react/tooltip-demo"),
  "trace-demo": () => import("@/examples/ktm/react/trace-demo"),
  "typeset-demo": () => import("@/examples/ktm/react/typeset-demo"),
  "word-rotate-demo": () => import("@/examples/ktm/react/word-rotate-demo"),
}

function PreviewLoading() {
  return (
    <span className="text-sm text-(--np-muted-foreground)">
      Loading preview…
    </span>
  )
}

const exampleComponents = Object.fromEntries(
  Object.entries(exampleLoaders).map(([name, loader]) => [
    name,
    dynamic(loader, { ssr: false, loading: PreviewLoading }),
  ])
) as Record<string, ComponentType>

function PreviewFallback() {
  return (
    <p className="max-w-60 text-center text-sm text-(--np-muted-foreground)">
      Install this component to use it in your project.
    </p>
  )
}

export function RegistryPreview({ name }: { name: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const Preview = exampleComponents[`${name}-demo`]

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: "400px 0px" }
    )

    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={rootRef} className="flex w-full items-center justify-center">
      {!visible ? (
        <span className="sr-only">Loading {name} preview</span>
      ) : name === "copy-button" ? (
        <CopyButton value="Copy this text">Copy</CopyButton>
      ) : Preview ? (
        <Preview />
      ) : (
        <PreviewFallback />
      )}
    </div>
  )
}
