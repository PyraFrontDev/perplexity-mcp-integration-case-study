---
id: runbooks
title: Runbooks
sidebar_position: 7
---

# Runbooks

These procedures are adapted from the session. They were not re-run for this repository.

## Health check (read-only)

1. List the services: `caddy`, `Tailscale`, `excalidraw-canvas`, `excalidraw-guard`, and the Blender proxy service.
2. Check listeners on ports 3000, 8080, 8281 and 9000. The guard (8281) and canvas (3000) must be bound to 127.0.0.1.
3. Call `http://127.0.0.1:3000/health` and note the element count.
4. List the guard tools and call `describe_scene`. The session listed 13.
5. Run `tailscale funnel status`. The target must be port 9000, not 3000 or 8281.
6. Check both connectors in Perplexity. Registration alone is not a tool test.

## Changing the Caddy configuration

1. Copy the current file to a private backup.
2. Make one change.
3. Run `validate`. Fix any error before continuing.
4. Run `reload`.
5. Test the unauthenticated request (expect 401), then an authenticated `initialize` on the exact path (expect 200). Test the Blender route separately.
6. To roll back, restore the structure from the backup but use the current tokens. A backup taken before a token change holds tokens that should no longer work.

## Restarting the canvas

1. Export the scene to a private file and check that the file is not empty.
2. Restart the service.
3. Read the element count. Import the file with `--replace` only if the scene is empty or may be overwritten.

## After a Windows restart (not yet tested)

The session ended with services set to automatic start, but without a restart of the finished system. Before relying on it, restart without opening any terminal and check, in this order: services, canvas health, guard tool list, Caddy 401 and 200 responses, Funnel status (and the Tailscale "Run unattended" setting if the connectors must work before sign-in), and one read-only call from each connector in Perplexity. [E15]
