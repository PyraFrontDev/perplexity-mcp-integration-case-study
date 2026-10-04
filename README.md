# Blender and Excalidraw MCP connectors for Perplexity

Documentation of a working setup that exposes a local Excalidraw canvas and a local Blender session to Perplexity as custom remote MCP connectors, on Windows, through Tailscale Funnel and Caddy.

Author: Robert Mielcarek

![Request path](static/img/architecture.svg)

## Problem

Perplexity connects to remote MCP servers over HTTPS. Blender and Excalidraw run on a local machine and use stdio or local HTTP/SSE. The goal was remote access without opening the application ports, with separate credentials for each connector and a limited tool set for Excalidraw.

## Approach

- Tested Excalidraw locally in three steps: browser canvas, CLI, then MCP over a temporary `mcp-proxy` bridge.
- Replaced the bridge with a FastMCP guard that publishes 13 of the 26 Excalidraw tools.
- Put Caddy in front, with one bearer token per connector and exact path rules.
- Published Caddy through Tailscale Funnel and ran the canvas and guard as Windows services.
- Used a metadata-only access log to find out why the connector form returned HTTP 401.

## Result

- The Excalidraw connector was added after the URL was changed from `/excalidraw/` to `/excalidraw/mcp`. Caddy had matched only the second path.
- After both tokens were replaced, the Blender connector was recreated and reported as connected.
- Not demonstrated: a tool call from Perplexity after registration, a restart test of the finished setup, the original Blender add-on installation. See [Known gaps](docs/limitations.md).

## Skills shown

Reverse proxy and routing (Caddy), MCP transports (stdio, SSE, Streamable HTTP), Windows service setup (NSSM), PowerShell diagnostics, access control and token handling, step-by-step debugging with logs, technical writing.

## Reading order

1. [Overview](docs/overview.md)
2. [Architecture](docs/architecture.md)
3. [Excalidraw implementation](docs/excalidraw.md)
4. [Blender](docs/blender.md)
5. [Troubleshooting](docs/troubleshooting.md)
6. [Verification matrix](docs/verification.md)

The remaining pages are the [change history](docs/history.md), [command reference](docs/commands.md), [runbooks](docs/runbooks.md), [security notes](docs/security.md), [evidence register](docs/evidence.md) and [publishing checklist](docs/publication.md). A PDF copy is in `pdf/`.

## Documentation site

The site uses Docusaurus 3.10.2 and needs Node.js 20 or newer.

```bash
npm install
npm run check
npm run start    # http://127.0.0.1:3002
npm run build
```

Port 3002 is only for the documentation site.

## Credits and scope

The MCP servers are [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) and [mcp_excalidraw](https://github.com/yctimlin/mcp_excalidraw). Their code is not part of this repository. The repository contains documentation and the site that presents it. Tokens, host names, local paths and the original conversation exports are left out.

Status: private review copy. No licence is set yet.
