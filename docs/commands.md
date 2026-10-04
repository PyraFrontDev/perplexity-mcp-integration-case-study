---
id: commands
title: Command reference
sidebar_position: 6
---

# Command reference

Commands are shown with placeholders. Replace `$REPO` with the path of your own Excalidraw MCP clone, and `<CADDY_EXE>` and `<CONFIG>` with the paths used by your Caddy service. The "Source" column says whether the command was run in the session. Output shown here is what the session reported, not a fresh run.

## Excalidraw CLI

| Command | Source | Notes |
| --- | --- | --- |
| `node dist/bin.js status` | Run from the wrong directory first | Node resolves `dist/` relative to the current directory. Use the clone directory or a full path. |
| `node "$REPO/dist/bin.js" status` | Run | Reports canvas state, element count and connected browser clients. Read-only. `running: true` does not show that the canvas renders. |
| `'[{"type":"rectangle","x":100,"y":100,"width":300,"height":200}]' \| node "$REPO/dist/bin.js" add -` | Run | Sends JSON on stdin; `-` means read stdin. Adds a shape to the canvas. |
| `node "$REPO/dist/bin.js" export --out "<BACKUP>.excalidraw"` | Run | Writes the scene to a file. Treat the file as private. |
| `node "$REPO/dist/bin.js" import "<BACKUP>.excalidraw" --replace` | Run | `--replace` overwrites the current scene. Check the scene first. |

## MCP bridge and guard

| Command | Source | Notes |
| --- | --- | --- |
| `uvx mcp-proxy --host 127.0.0.1 --port 8181 --cwd "$REPO" -- node "$REPO/dist/index.js"` | Run (temporary) | `--` ends the proxy options. Everything after it is the child command. Exposes all 26 tools, so keep it on loopback and remove it once the guard is in place. |
| `uv run --no-project --with "fastmcp-slim[client,server]==4.0.10" python <GUARD_SCRIPT>` | Run | Starts the guard on 127.0.0.1:8281. Pinned to the version used in the session. |
| `uvx --from "fastmcp-slim[client,server]==4.0.10" fastmcp list http://127.0.0.1:8281/mcp --auth none` | Run | Lists published tools (13 in the session). `--auth none` skips OAuth for the local test. A provider error with "No tools found" is a failure. |
| `... fastmcp call http://127.0.0.1:8281/mcp describe_scene --auth none` | Run | Read-only test of an allowed tool. |
| `... fastmcp call http://127.0.0.1:8281/mcp get_resource --auth none` | Run | Negative test with a harmless excluded tool. Do not use `clear_canvas` for this. |

## JSON-RPC check

The session used `POST /mcp` with `Accept: application/json, text/event-stream` and an `initialize` body (protocol version `2025-06-18`). Later calls (`notifications/initialized`, `tools/list`, `tools/call`) reused the session ID from the response header. Opening `/mcp` in a browser does not exercise this path. Session IDs and tokens must not be pasted into tickets or chats.

## Caddy

| Command | Source | Notes |
| --- | --- | --- |
| `Copy-Item <CONFIG> <PRIVATE_BACKUP>` | Run | The backup may contain tokens. Keep it out of version control. |
| `& <CADDY_EXE> validate --config <CONFIG> --adapter caddyfile` | Run | Syntax check only. Does not change the running server. |
| `& <CADDY_EXE> reload --config <CONFIG> --adapter caddyfile` | Run | Applies the file to the running service. The session first used a guessed executable path; it failed before running. |
| `nssm get caddy Application` | Run | Reads the executable path configured for the service. |

## Windows and Tailscale

| Command | Source | Notes |
| --- | --- | --- |
| `Get-Service caddy,Tailscale,excalidraw-canvas,excalidraw-guard` | Run in similar form | Service state only. |
| `Get-NetTCPConnection -State Listen -LocalPort 3000,8281,9000 -ErrorAction SilentlyContinue` | Run in similar form | Shows which process owns a port. No output means no listener at that moment. |
| `nssm install excalidraw-guard` | Run through the NSSM dialog | Needs an elevated shell. Set the program, arguments, working directory, a dependency on the canvas service and output logs. |
| `tailscale funnel status` | Run | Read-only. |
| `tailscale funnel reset` | Run | Removes the Funnel configuration and cuts remote access to both connectors. |
| `tailscale funnel --bg 9000` | Run | Publishes local port 9000 publicly. Run it only after the token checks pass. |
