# Parser

- Keep the recursive-descent structure aligned with `docs/spec.md`: use one method per grammar rule, matching the rule names where practical.
- Raise `SlopSyntaxError` with the offending token's line and a message that describes what token was found (or that end of file was reached). Route errors through `expect()` and `error()` so the found token is included consistently.
- Keep parser responsibilities to syntax only; semantic checks like duplicate parameters or `ship` outside a `clanker` still report syntax errors where required by the spec.
