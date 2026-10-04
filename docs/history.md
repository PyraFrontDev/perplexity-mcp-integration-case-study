---
id: history
title: Change history
sidebar_position: 5
---

# Change history

The entries follow the order of the Excalidraw session. Most of the session has no timestamps, so only the sequence is recorded. "Evidence" points to the [register](evidence.md).

| # | Change | Reason | Result | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Ran the CLI by full path instead of from `System32` | `MODULE_NOT_FOUND` | Status and test shape worked | E01 |
| 2 | Added `mcp-proxy` on 8181 | Needed an HTTP endpoint for the stdio server | Initialize, 26 tools, one tool call | E02 |
| 3 | Backed up the Caddyfile and prepared an Excalidraw route | Add a second connector next to Blender | Syntax check passed; a second copy overwrote the first backup, so the backup was checked by content | E03 |
| 4 | Wrote the FastMCP guard with the 8181 bridge as upstream | Hide destructive tools | Responded 200, listed no tools (`Missing session ID`) | E04 |
| 5 | Switched the guard to a direct stdio upstream | Remove the failing hop | 13 tools; allowed read worked; excluded tool refused | E05 |
| 6 | Exported the scene, moved the canvas to an NSSM service | Autostart | Empty scene after the switch; restored from the export | E06 |
| 7 | Installed `excalidraw-guard` as a service | Autostart | Service shown as running at the end | E07, E15 |
| 8 | Pointed the Excalidraw route to 8281 and reloaded Caddy | Publish the guarded endpoint | Local 401 without token, 200 with token | E08, E09 |
| 9 | Reset Funnel, replaced both tokens, reloaded Caddy | Both tokens had been pasted into the conversation | Old tokens rejected locally, new accepted | E10, E11 |
| 10 | Re-enabled Funnel to Caddy | Restore remote access | Authenticated public `initialize` returned 200 | E12 |
| 11 | Recreated the Blender connector with the new token | Old token no longer valid | Reported as connected | E12 |
| 12 | Enabled a metadata-only access log in Caddy | Connector registration returned 401 | Showed POSTs to `/excalidraw/` | E13 |
| 13 | Changed the connector URL to `/excalidraw/mcp` | Path mismatch | Connector added | E14 |

## Decisions

- **One token per connector, exact path matching.** A wrong path returns 401 instead of reaching the backend. This is the reason the connector URL had to be corrected rather than the rule relaxed. [E08][E13]
- **Allowlist in the MCP layer.** A bearer token decides who can connect; the allowlist decides which tools that client can use. Caddy cannot filter JSON-RPC method calls on its own. [E05]
- **Direct stdio upstream for the guard.** The HTTP-to-HTTP variant failed in the provider session handling. [E04][E05]
- **Scene export before service changes.** The canvas does not persist elements on its own. [E06]
- **Blender output changed from video to GLB.** The animation will run in Three.js. [E16]
