import { spawn } from "node:child_process"
import { readdir } from "node:fs/promises"
import { join } from "node:path"
import { Plugin } from "@opencode/plugin"

interface ExampleResult {
  name: string
  exitCode: number | null
  firstLine: string
}

function runSlop(root: string, file: string): Promise<{ stdout: string; exitCode: number | null }> {
  return new Promise((resolve, reject) => {
    const child = spawn("uv", ["run", "--no-active", "sloperator.py", file], {
      cwd: root,
      stdio: ["ignore", "pipe", "pipe"],
    })

    let stdout = ""

    child.stdout.setEncoding("utf8")
    child.stdout.on("data", (chunk: string) => {
      stdout += chunk
    })

    child.on("error", reject)
    child.on("close", (exitCode) => resolve({ stdout, exitCode }))
  })
}

export default Plugin.define({
  id: "sloperator.example-outputs",
  async setup(ctx) {
    const root = ctx.location.directory
    const examplesDir = join(root, "examples")

    await ctx.tool.transform((tools) => {
      tools.add({
        name: "example_outputs",
        description:
          "Run every .slop example and return each filename, exit code and first output line as JSON.",
        input: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        options: { codemode: false },
        execute: async () => {
          const entries = await readdir(examplesDir, { withFileTypes: true })
          const files = entries
            .filter((entry) => entry.isFile() && entry.name.endsWith(".slop"))
            .map((entry) => entry.name)
            .sort()

          const examples: ExampleResult[] = await Promise.all(
            files.map(async (name) => {
              const result = await runSlop(root, join(examplesDir, name))
              return {
                name,
                exitCode: result.exitCode,
                firstLine: result.stdout.split(/\r?\n/, 1)[0] ?? "",
              }
            }),
          )

          return { content: JSON.stringify({ examples }) }
        },
      })
    })
  },
})
