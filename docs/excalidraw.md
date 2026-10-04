---
id: excalidraw
title: Excalidraw implementation
sidebar_position: 3
---

# Excalidraw implementation

The upstream server is [yctimlin/mcp_excalidraw](https://github.com/yctimlin/mcp_excalidraw). The sections below follow the order of the original session.

## 1. Canvas and CLI

The canvas opened in the browser on port 3000. The first `node dist/bin.js status` failed with `MODULE_NOT_FOUND`, because the shell was in `System32` and Node looked for `dist/bin.js` there. Running the script by its full path fixed it. `status` then reported `running: true` and one browser client. A rectangle added through the CLI appeared in the canvas after the user checked the correct address. [E01]

## 2. MCP over a temporary bridge

`mcp-proxy` started the stdio server and listened on `127.0.0.1:8181`. A manual JSON-RPC `initialize` returned 200 with the server name and version, `tools/list` returned 26 tools, and a `create_element` call returned a success message. [E02]

## 3. Tool allowlist

A Python script using FastMCP 4.0.10 wraps the server and calls `enable(names=ALLOWED_TOOLS, only=True)`. The allowed tools cover creating, updating, querying, grouping and aligning elements, reading the scene, taking a screenshot and setting the viewport. Deletion, clearing the canvas, import/export and the share-link export are not published.

The first attempt used the 8181 bridge as upstream and failed (see [Architecture](architecture.md)). With a direct stdio upstream, `fastmcp list` returned 13 tools. `describe_scene` returned the two test rectangles, and `get_resource`, which is not in the allowlist, returned "Tool not found". [E04][E05]

## 4. Services and scene backup

The canvas keeps its scene in memory. Before the manual canvas process was replaced by a service, the scene was exported to a `.excalidraw` file (two elements, 1552 bytes). The new service started with an empty scene; `import --replace` restored both elements. [E06]

The guard was first started by hand. A laptop restart ended that process, and it was started by hand again. The user then installed `excalidraw-guard` with NSSM, following instructions that set a dependency on the canvas service and stdout/stderr log files. The final service listing shows both services running with automatic start. After the restart the scene still held two elements, and no new import was run; the cause was not investigated. [E07][E15]

## 5. Gateway

Caddy was edited so the Excalidraw route points to 8281 instead of 8181. The first validation attempt used a guessed executable path and did not run; the real path was read from the service configuration, and validate plus reload then succeeded. Without a token the route returned 401; with the token read from the Caddy file, `initialize` returned 200. [E08][E09]

## 6. Credential incident

A Caddyfile excerpt containing both bearer tokens was pasted into the conversation. Both tokens were treated as exposed. Funnel was reset, two new tokens were generated and stored with Windows DPAPI, and a candidate Caddyfile was validated and reloaded. Local tests showed the old Excalidraw token returning 401 and the new one 200; for Blender the old token returned 401 and the new one reached the backend. Funnel was enabled again afterwards. [E10][E11][E12]

## 7. HTTP 401 when adding the connector

An authenticated request to the public URL returned 200, but Perplexity still reported 401. A diagnostic log field recorded the method, a sanitized path, the status and whether `Authorization` was present. Three POST requests had the header but targeted `/excalidraw/`. The Caddy matcher only accepted `/excalidraw/mcp`. After the URL in the connector form was changed to end in `/excalidraw/mcp`, the connector was added. [E13][E14]
