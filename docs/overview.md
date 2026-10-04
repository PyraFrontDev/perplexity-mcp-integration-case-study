---
id: overview
title: Overview
sidebar_position: 1
---

# Overview

This repository documents how I connected a local Blender installation and a local Excalidraw canvas to Perplexity as custom remote MCP connectors. The work was done on a Windows machine. Both applications stay on the loopback interface; a single authenticated gateway handles all outside access.

The Excalidraw part is documented in detail, because the whole procedure was recorded command by command. For Blender, the available records start from an already working connection and cover later use of that connection. The original add-on installation is not part of the evidence, so this repository does not describe it. See [Known gaps](limitations.md).

## Problem

Perplexity can call remote MCP servers over HTTPS. Blender and Excalidraw run locally and speak stdio or local HTTP/SSE. Connecting them required a public entry point, per-connector credentials, path-based routing, and a way to limit what the Excalidraw connector can do.

## What was built

- A local Excalidraw canvas on port 3000, checked first through its CLI and then through MCP.
- A FastMCP guard on `127.0.0.1:8281` that starts the Excalidraw MCP server over stdio and exposes 13 of its 26 tools.
- Caddy on `127.0.0.1:9000`, with one bearer token per connector and exact path matching.
- Tailscale Funnel forwarding public HTTPS to Caddy.
- Windows services (NSSM) for the Excalidraw canvas and the guard.
- A metadata-only Caddy log used to find out why Perplexity rejected the connector with HTTP 401. [E13]

## Outcome

Excalidraw was added to Perplexity after the connector URL was corrected from `/excalidraw/` to `/excalidraw/mcp`. The user confirmed the result. A separate message confirmed that Blender was connected again after its token had been replaced. [E12][E14]

The records do not show a tool call from Perplexity after registration, a clean reboot with the final configuration, or a finished Blender export. These items are listed in the [verification matrix](verification.md).

## Contents

[Architecture](architecture.md) · [Excalidraw](excalidraw.md) · [Blender](blender.md) · [Change history](history.md) · [Commands](commands.md) · [Runbooks](runbooks.md) · [Troubleshooting](troubleshooting.md) · [Security](security.md) · [Verification](verification.md) · [Evidence](evidence.md) · [Known gaps](limitations.md) · [Publishing](publication.md)
