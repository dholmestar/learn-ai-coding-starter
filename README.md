# Sloperator

A tree-walking interpreter for [SlopLang](docs/spec.md), written in Python.

## Run

```bash
uv run sloperator.py examples/hello.slop
uv run sloperator.py --check examples/hello.slop  # check syntax without running
```

## Validation

```bash
uv run pytest                # tests
uv run ruff format --check   # formatting
uv run ruff check            # linting
uv run ty check              # type checking
```

## Playground

```bash
uv run playground/server.py
```

Then open <http://localhost:8080>.

## Language Reference

See [docs/spec.md](docs/spec.md) for the complete SlopLang specification,
including syntax, values, variables, control flow, and built-in functions.

## Layout

| Path                    | What it is                                             |
| ----------------------- | ------------------------------------------------------ |
| `sloperator.py`         | Command-line entrypoint                                |
| `sloperator/runner.py`  | Runs source through lexing, parsing, and evaluation    |
| `sloperator/lexer/`     | Source text to tokens                                  |
| `sloperator/parser/`    | Tokens to AST (`ast.py` holds the node definitions)    |
| `sloperator/evaluator/` | Walks the AST: values, environments, the interpreter   |
| `examples/`             | Example programs                                       |
| `tests/`                | Pytest suite                                           |
| `playground/`           | Web server and editor page for running programs        |
| `docs/spec.md`          | The language specification                             |
