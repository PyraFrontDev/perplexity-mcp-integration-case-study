---
id: security
title: Security
sidebar_position: 9
---

# Security

## Layers

| Layer | What it does | What it does not do |
| --- | --- | --- |
| Tailscale Funnel | Makes one HTTPS address reachable from the internet | No MCP-level filtering |
| Caddy token and path rules | Lets a request through only with the connector's token on the expected path | Does not restrict tools after the connection is accepted |
| FastMCP allowlist | Publishes 13 of 26 Excalidraw tools and refuses the rest | Does not filter what the allowed tools do with the scene |
| Loopback binds | Keep ports 3000, 8080, 8281 and 9000 off the network interface | Do not help if a local process is compromised |

An API key controls access to the endpoint. The allowlist controls what an authorised client can do. Both are needed. [E05]

## Tokens

- The two connectors use different tokens. A token for one route does not open the other. [E08]
- Tokens were generated with a cryptographic random generator and stored encrypted for the current Windows user (DPAPI). [E11]
- Both tokens were exposed when a Caddyfile excerpt was pasted into the conversation. Funnel was reset, both tokens were replaced, and the old ones were tested and rejected before access was restored. [E10][E11]
- Caddyfile backups from before the replacement still contain the old tokens. They are not valid any more, but they should not be committed or shared.
- Pasting a token through the clipboard leaves a copy in the clipboard history. Clear it after use.

## Logging

The diagnostic log records metadata only: method, sanitized path, status and the presence of headers. It does not record header values. It should be switched off or rotated after use, and the file should stay out of version control. [E13]

## Blender

The upstream project describes `execute_blender_code`, which runs Python inside Blender, and an optional safe mode. The records show a token on the Blender route but no tool allowlist and no confirmation that safe mode was on. Anyone holding the Blender token can run code in the open Blender session. [E11]

## Excalidraw data

The canvas stores scenes in memory and exports them on request. The upstream share-link export sends data to an external service, which is why it is not in the allowlist. Exported `.excalidraw` files may contain diagram content and should be kept private.

## What is excluded from this repository

Raw conversation exports, tokens (current or replaced), DPAPI files, Caddy backups, access logs, the public hostname, Windows user names and paths, and screenshots with any of these.
