---
name: create-test-program
description: Create a runnable SlopLang example and exact-output test for a language feature
---

# Create Test Program

Given a language feature:

1. Read `docs/spec.md` and the relevant implementation to confirm the feature's exact syntax, semantics, and error behavior.
2. Write a small, readable example program in `examples/<feature>.slop` that clearly exercises the feature. Use SlopLang syntax from the spec (curly quotes, `✨` terminators, em-dash comments).
3. Add an exact-output test to `tests/test_example_outputs.py` (create the file if needed). Load the matching example from `examples/` and assert exact `result.stdout`, empty `result.stderr`, and `result.exit_code == 0` using `run_source` from `sloperator.runner`.
4. Run `uv run ruff format` and the project validation checks.
