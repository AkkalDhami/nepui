import { Suspense } from "react"
import type { Metadata } from "next"
import { ThemeGenerator } from "@/components/theme-generator/theme-generator"

export const metadata: Metadata = {
  title: "Create a Theme",
  description:
    "Create a nepui theme with presets, colors, radius, density, and shadows, then copy your tokens.css.",
}

export default function Page() {
  return (
    <main className="create-page">
      <Suspense
        fallback={
          <div className="tg-root tg-loading" role="status">
            Loading theme generator…
          </div>
        }
      >
        <ThemeGenerator />
      </Suspense>
    </main>
  )
}
