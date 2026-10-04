---
id: troubleshooting
title: Troubleshooting
sidebar_position: 8
---

# Troubleshooting

| Symptom | Check | Cause found in the session | Action |
| --- | --- | --- | --- |
| `Cannot find module '...\System32\dist\bin.js'` | Current directory of the shell | Relative path used from `System32` | Run from the clone or use a full path. [E01] |
| CLI reports success, shape not visible | Canvas address, `browserClients` in `status` | Wrong browser tab; canvas is on port 3000 | Open the same address that `status` reports. [E01] |
| Guard returns 200, `fastmcp list` shows "No tools found" | Guard log | `Missing session ID` from the HTTP upstream | Use a direct stdio upstream. [E04][E05] |
| Guard process gone after a restart | Listener on 8281 | The guard had been started by hand | Run it as a service. [E07] |
| Port 8281 still taken | Owning process ID | Old manual guard | Stop that process, then start the service. [E07] |
| 401 without token | None | Expected | Test the authenticated request separately. [E09] |
| Public `initialize` returns 200, connector form returns 401 | Access log with method, path and header presence | Connector sent POST to `/excalidraw/` | Use the URL ending in `/excalidraw/mcp`. [E13][E14] |
| Blender request with the new token returns 404 on `/` | Compare with old token (401) | Token accepted, path not served by the backend | Test the SSE endpoint itself. [E11] |
| Scene empty after the canvas service starts | Element count | Canvas keeps the scene in memory | Import the last export. [E06] |

## The 401 in detail

The access log gained fields for the request method, the original path, the status and two booleans (`Authorization` present, `X-API-Key` present). Token values were not logged. After a local request without a token and a registration attempt from Perplexity, the log held one GET to `/excalidraw/mcp` without a header and three POSTs with the header to `/excalidraw/`. All four returned 401. The matcher accepted only `/excalidraw/mcp`, so the rule worked as written and the connector URL was the problem. The record does not show how Perplexity builds its request URLs. [E13][E14]

Some earlier attempts in the same session chased clipboard handling. Two checks returned `False` because the check itself overwrote the clipboard. They were not the cause of the 401. [E13]
