---
id: evidence
title: Evidence register
sidebar_position: 11
---

# Evidence register

Two private conversation exports were used. **A** is a mixed conversation about a web-designer portfolio project and Blender work. **B** is the Excalidraw and HTTP 401 conversation. A "block" is one top-level section of an export, numbered from 1. The exports are not part of this repository, because they contain tokens, host names and local paths.

| ID | Source | Content |
| --- | --- | --- |
| E01 | B 2–6 | Wrong working directory, canvas status, test shape |
| E02 | B 7–10 | `mcp-proxy` bridge: initialize, 26 tools, tool call |
| E03 | B 14–18 | Caddyfile backups and syntax check |
| E04 | B 23–24 | Guard over HTTP upstream, `Missing session ID` |
| E05 | B 30–32 | Guard over stdio, 13 tools, allowed and refused calls |
| E06 | B 33–41 | Scene export, canvas as a service, restore |
| E07 | B 47–55 | Laptop restart, manual guard, NSSM install |
| E08 | B 56–61 | Route moved to 8281, wrong executable path, reload |
| E09 | B 62–64 | Local 401 and 200 checks |
| E10 | B 65–70 | Funnel status, token exposure, Funnel reset |
| E11 | B 71–75 | New tokens, validate, reload, old and new token tests |
| E12 | B 76–79 | Funnel enabled again, public 200, Blender connector recreated |
| E13 | B 80–95 | 401 on registration, clipboard checks, diagnostic log |
| E14 | B 96 | User confirms the Excalidraw connector |
| E15 | B 97–98 | Service list and Funnel status |
| E16 | A 12–23 | Blender session, scene description, GLB decision |
| E17 | A 24–25 | Notes on Windows, WSL2 and Docker |

Upstream references: [MCP for Blender](https://github.com/ahujasid/mcp-for-blender), [mcp_excalidraw](https://github.com/yctimlin/mcp_excalidraw), [Caddy](https://caddyserver.com/docs/), [Tailscale Funnel](https://tailscale.com/kb/1223/funnel), [FastMCP](https://gofastmcp.com).
