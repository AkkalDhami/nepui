import { describe, expect, it } from "vitest"
import { createProgram } from "./cli"

describe("init command", () => {
  it("exposes the --preset option", () => {
    const command = createProgram().commands.find(
      (candidate) => candidate.name() === "init"
    )
    const option = command?.options.find(
      (candidate) => candidate.long === "--preset"
    )

    expect(option?.required).toBe(true)
    expect(option?.description).toContain("theme preset")
  })
})
