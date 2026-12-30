# AGENTS.md

## Project Layout

- `sloperator.py` — CLI entrypoint (`--check` parses without running).
- `sloperator/runner.py` — wires lexer, parser, and interpreter; tests typically use `run_source(source)`.
- `sloperator/lexer/`, `sloperator/parser/`, `sloperator/evaluator/` — source pipeline; errors live in `sloperator/errors.py`.
- `examples/` — sample `.slop` programs; `playground/` — web playground server.
- `tests/` — pytest suite.

## Validation

After any code changes, run `uv run ruff format` to format the files. Then run all four checks from the project root:

```bash
uv run pytest
uv run ruff format --check
uv run ruff check
uv run ty check
```

Run the comparison precedence tests with:

```bash
uv run pytest tests/test_comparisons.py
```

## Regression Tests

Add a focused regression test whenever fixing a bug, changing edge-case behavior, or implementing a feature that could silently regress. Put small language/runtime cases in the relevant `tests/test_*.py` file, assert exact stdout/stderr/exit codes where applicable, and run the full validation suite afterward.

## Language Behavior

See [docs/spec.md](docs/spec.md) for the SlopLang specification and source of truth.
