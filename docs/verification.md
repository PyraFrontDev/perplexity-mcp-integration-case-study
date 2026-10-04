---
id: verification
title: Verification matrix
sidebar_position: 10
---

# Verification matrix

The status column uses three values. **Observed**: a command result appears in the records. **Reported**: the user stated the result without a transcript. **Not shown**: no evidence in the records. None of these were re-tested while writing this repository.

| Check | Status | Notes |
| --- | --- | --- |
| Canvas, CLI status, test shape | Observed, then reported | Shape seen in the canvas after the user checked the correct tab. [E01] |
| `mcp-proxy` initialize, `tools/list`, `tools/call` | Observed | 26 tools. [E02] |
| Guard: 13 tools, allowed read, excluded tool refused | Observed | [E05] |
| Scene export and restore | Observed | 2 elements, 1552-byte file. [E06] |
| Caddy: 401 without token, 200 with token | Observed | Local, Excalidraw route. [E09] |
| Old tokens rejected, new tokens accepted | Observed | Excalidraw 401/200; Blender 401/404. The 404 is not an SSE test. [E11] |
| Public Funnel, authenticated `initialize` | Observed | 200. [E12] |
| Excalidraw connector added in Perplexity | Reported | After the URL fix. [E14] |
| Blender connector connected after token change | Reported | [E12] |
| Tool call through either connector from Perplexity | Not shown | |
| Services running with automatic start | Observed | Snapshot only. [E15] |
| Guard replaced a manual process after a restart | Observed | Partial: the restart came before the service existed. [E07] |
| Full restart with the final configuration, then connector use | Not shown | |
| Blender allowlist or safe mode | Not shown | |
| Blender add-on installation | Not shown | |
| GLB export of the RM monogram | Not shown | Listed as a next step. [E16] |
