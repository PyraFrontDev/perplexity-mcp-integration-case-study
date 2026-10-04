---
id: architecture
title: Architecture
sidebar_position: 2
---

# Architecture

![Request path from Perplexity to the local applications](../static/img/architecture.svg)

| Component | Role | Reachability |
| --- | --- | --- |
| Perplexity connectors | Blender over SSE, Excalidraw over Streamable HTTP | Remote client |
| Tailscale Funnel | Public HTTPS entry, forwards to Caddy | Public |
| Caddy, port 9000 | Checks the bearer token and path, strips the `/excalidraw` prefix, proxies upstream | Loopback only |
| Excalidraw guard, port 8281 | FastMCP server that starts the Excalidraw MCP server over stdio and publishes 13 tools | Loopback only |
| Excalidraw canvas, port 3000 | Browser canvas with REST and WebSocket sync | Loopback only |
| Blender MCP proxy, port 8080 | Existing route to the Blender add-on | Loopback only |

Caddy matches `/excalidraw/mcp` together with the Excalidraw token and forwards it to the guard as `/mcp`. Any other path under `/excalidraw` returns 401. Requests with the Blender token go to port 8080. Everything else returns 401. [E08]

## Earlier stage

Before the guard, Excalidraw was exposed locally through `mcp-proxy` on port 8181. That bridge worked (initialize, `tools/list` and `tools/call` all succeeded), but it published all 26 tools. It was used for testing and then replaced. [E02]

The first guard variant proxied the 8181 endpoint over HTTP. It answered 200, yet the provider logged `Missing session ID` and listed no tools. The guard was changed to start the Excalidraw server directly over stdio, which fixed the listing. [E04][E05]

## Notes

- The diagram shows ports only. It does not contain a hostname or credential.
- The public hostname, token values and local paths from the original machine are not part of this repository.
- Port 3002 is used by the documentation site for local development. It is unrelated to the MCP setup.
