import type { SVGProps } from "react"
import Link from "next/link"
import type { Route } from "next"
import { RegistryPreview } from "./registry-preview"
import registry from "@/registry-react.json"
import { CopyButton } from "../docs/copy-button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/react/card"

const items = [
  ...new Map(registry.items.map((item) => [item.name, item] as const)).values(),
].filter((item) => item.name !== "typeset")

function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  )
}

const textEffectCategories: Record<string, string> = {
  "gradient-text": "text-effects",
  "highlight-text": "text-effects",
  "word-rotate": "text-effects",
}

function getDocsHref(name: string): Route | null {
  if (name === "aurora") return "/docs/backgrounds/react/aurora" as Route

  const category = textEffectCategories[name] ?? "components"

  return `/docs/${category}/react/${name}` as Route
}

export function RegistryShowcase() {
  return (
    <section
      id="components"
      aria-labelledby="registry-showcase-title"
      className="mx-auto mt-20 max-w-7xl px-4 py-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-2">
          <h2
            id="registry-showcase-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Every component, ready to make your own.
          </h2>
          <p className="text-base leading-7 text-(--np-muted-foreground)">
            Explore all {items.length} React registry entries, from accessible
            controls to motion and text effects. Copy an install command or open
            the docs for source and usage.
          </p>
        </div>
        <Link
          href="/docs/components"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-(--np-foreground) underline-offset-4 hover:underline"
        >
          Browse documentation
          <ArrowUpRightIcon />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => {
          const command = `npx nepui@latest add ${item.name}`
          const docsHref = getDocsHref(item.name)

          return (
            <Card key={item.name} data-component={item.name}>
              <CardHeader>
                <Link href={docsHref || "/"} className="group min-w-0">
                  <CardTitle className="font-medium tracking-tight underline-offset-2 group-hover:underline">
                    {item.title}
                  </CardTitle>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-(--np-muted-foreground)">
                    {item.description}
                  </p>
                </Link>
              </CardHeader>

              <CardContent className="not-typeset relative flex min-h-56 flex-1 items-center justify-center overflow-hidden border-y border-(--np-border) p-5">
                <RegistryPreview name={item.name} />
              </CardContent>

              <CardFooter>
                <code className="min-w-0 flex-1 truncate font-code text-sm text-(--np-muted-foreground)">
                  {command}
                </code>
                <CopyButton
                  value={command}
                  aria-label={`Copy install command for ${item.title}`}
                />
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
