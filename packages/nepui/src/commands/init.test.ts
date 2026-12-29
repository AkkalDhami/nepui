import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import fs from "fs-extra"
import os from "node:os"
import path from "node:path"
import { DEFAULT_STATE, decodePreset, fullCss } from "@nepui/presets"
import { fetchTokens } from "@/registry/fech.js"
import { installProjectDependencies } from "@/utils/package-manager.js"
import { UsageError } from "@/utils/errors.js"
import { initCommand } from "./init"

vi.mock("@/registry/fech.js", () => ({
  fetchTokens: vi.fn(),
}))

vi.mock("@/utils/package-manager.js", () => ({
  installProjectDependencies: vi.fn(),
}))

const fetchTokensMock = vi.mocked(fetchTokens)
const installDependenciesMock = vi.mocked(installProjectDependencies)

let projectDirectory: string

beforeEach(async () => {
  projectDirectory = await fs.mkdtemp(
    path.join(os.tmpdir(), "nepui-preset-init-")
  )
  vi.clearAllMocks()
})

afterEach(async () => {
  await fs.remove(projectDirectory)
})

describe("init --preset", () => {
  it("writes generated HTML tokens under the configured source root", async () => {
    await initCommand({
      directory: projectDirectory,
      target: "html",
      src: "src",
      preset: "nCxwo9Pg",
      force: true,
    })

    const css = await fs.readFile(
      path.join(projectDirectory, "src", "styles", "tokens.css"),
      "utf8"
    )
    const config = await fs.readJson(path.join(projectDirectory, "nepui.json"))

    expect(css).toBe(fullCss(decodePreset("nCxwo9Pg", DEFAULT_STATE)!))
    expect(config).toEqual({
      $schema: "https://nepui.vercel.app/schema.json",
      target: "html",
      src: "src",
      preset: "nCxwo9Pg",
    })
    expect(fetchTokensMock).not.toHaveBeenCalled()
  })

  it("writes React tokens to components/nepui and installs dependencies", async () => {
    await fs.writeJson(path.join(projectDirectory, "package.json"), {
      name: "preset-test",
      version: "1.0.0",
    })

    await initCommand({
      directory: projectDirectory,
      target: "react",
      src: "src",
      preset: "n3HremVE",
      force: true,
    })

    expect(
      await fs.pathExists(
        path.join(projectDirectory, "src", "components", "nepui", "tokens.css")
      )
    ).toBe(true)
    expect(installDependenciesMock).toHaveBeenCalledWith(projectDirectory, [
      "@base-ui/react",
      "class-variance-authority",
      "cn",
    ])
    expect(fetchTokensMock).not.toHaveBeenCalled()
  })

  it("canonicalizes legacy preset codes in nepui.json", async () => {
    await initCommand({
      directory: projectDirectory,
      target: "html",
      src: ".",
      preset: "np1.default.default.lg.default.default.0",
      force: true,
    })

    const config = await fs.readJson(path.join(projectDirectory, "nepui.json"))
    expect(config.preset).toBe("n3HremVE")
  })

  it("rejects invalid presets before fetching or writing files", async () => {
    await expect(
      initCommand({
        directory: projectDirectory,
        target: "html",
        src: ".",
        preset: "not-a-preset",
        force: true,
      })
    ).rejects.toBeInstanceOf(UsageError)

    expect(fetchTokensMock).not.toHaveBeenCalled()
    expect(await fs.pathExists(path.join(projectDirectory, "nepui.json"))).toBe(
      false
    )
    expect(
      await fs.pathExists(path.join(projectDirectory, "styles", "tokens.css"))
    ).toBe(false)
  })

  it("keeps the registry fetch behavior when no preset is supplied", async () => {
    fetchTokensMock.mockResolvedValueOnce("/* registry tokens */")

    await initCommand({
      directory: projectDirectory,
      target: "html",
      src: ".",
      force: true,
    })

    expect(fetchTokensMock).toHaveBeenCalledWith(undefined)
    expect(
      await fs.readFile(
        path.join(projectDirectory, "styles", "tokens.css"),
        "utf8"
      )
    ).toBe("/* registry tokens */")
  })
})
