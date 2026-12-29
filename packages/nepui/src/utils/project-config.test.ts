import { afterEach, beforeEach, describe, expect, it } from "vitest"
import fs from "fs-extra"
import os from "node:os"
import path from "node:path"
import { InstallationError } from "@/utils/errors.js"
import { readProjectConfig } from "./project-config"

let projectDirectory: string

beforeEach(async () => {
  projectDirectory = await fs.mkdtemp(
    path.join(os.tmpdir(), "nepui-preset-config-")
  )
})

afterEach(async () => {
  await fs.remove(projectDirectory)
})

describe("preset configuration", () => {
  it("reads and canonicalizes a legacy preset", async () => {
    await fs.writeJson(path.join(projectDirectory, "nepui.json"), {
      target: "html",
      src: ".",
      preset: "np1.default.default.lg.default.default.0",
    })

    await expect(readProjectConfig(projectDirectory)).resolves.toEqual({
      target: "html",
      src: ".",
      preset: "n3HremVE",
    })
  })

  it("rejects an invalid preset", async () => {
    await fs.writeJson(path.join(projectDirectory, "nepui.json"), {
      target: "html",
      src: ".",
      preset: "invalid",
    })

    await expect(readProjectConfig(projectDirectory)).rejects.toBeInstanceOf(
      InstallationError
    )
  })
})
