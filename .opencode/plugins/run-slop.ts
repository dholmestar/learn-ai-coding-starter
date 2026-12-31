import { spawn } from "node:child_process"
import { isAbsolute, join } from "node:path"
import { Plugin } from "@opencode/plugin"

/** Root of the Sloperator project (contains sloperator.py, pyproject.toml and .venv). */
const SLOP_ROOT = "/home/holme/learn-ai-coding-starter"

interface SlopResult {
  stdout: string
  stderr: string
  exitCode: number | null
}

function runSlop(file: string): Promise<SlopResult> {
  return new Promise((resolve, reject) => {
    const child = spawn("uv", ["run", "--no-active", "sloperator.py", file], {
      cwd: SLOP_ROOT,
      stdio: ["ignore", "pipe", "pipe"],
    })

    let stdout = ""
    let stderr = ""

    child.stdout.setEncoding("utf8")
    child.stderr.setEncoding("utf8")
    child.stdout.on("data", (chunk: string) => {
      stdout += chunk
    })
    child.stderr.on("data", (chunk: string) => {
      stderr += chunk
    })

    child.on("error", reject)
    child.on("close", (exitCode) => resolve({ stdout, stderr, exitCode }))
  })
}

export default Plugin.define({
  id: "sloperator.run-slop",
  setup: async (ctx) => {
    await ctx.tool.transform((tools) => {
      tools.add({
        name: "run_slop",
        description:
          "Run a SlopLang (.slop) program with Sloperator and return its stdout, stderr and exit code as JSON.",
        input: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description:
                "Path to the .slop file. Relative paths resolve against the Sloperator project root.",
            },
          },
          required: ["path"],
          additionalProperties: false,
        },
        options: { codemode: false },
        execute: async (input) => {
          const { path } = input as { path: string }
          const file = isAbsolute(path) ? path : join(SLOP_ROOT, path)
          const result = await runSlop(file)
          return { content: JSON.stringify(result) }
        },
      })
    })

    await ctx.tool.transform((tools) => {
      tools.update("run_slop", (tool) => {
        tool.description +=
          " Use this tool to run individual .slop examples when checking language behavior. Use the test suite for regression testing."
      })
    })
  },
})
