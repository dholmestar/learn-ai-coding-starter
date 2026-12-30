---
description: Start the Sloperator playground server on a port
---

Use `$ARGUMENTS` as the port, defaulting to `8080` if no port is provided.

Current listening TCP sockets:

!`lsof -nP -iTCP -sTCP:LISTEN`

Check the listening sockets and running processes for an existing Sloperator server before starting a new one. If an existing Sloperator server is already running, report it instead of starting another. Otherwise, use `uv run playground/server.py <port>` in the background with the resolved port.
