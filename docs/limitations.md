---
id: limitations
title: Known gaps
sidebar_position: 12
---

# Known gaps and limitations

- **Blender setup.** The add-on installation, the proxy start-up and the first registration are not in the records. The Blender chapter starts from a working connection. [E12][E16]
- **Blender scene.** Scene values come from the session text. There is no `.blend` or `.glb` file, and two summaries differ. [E16]
- **Blender restrictions.** No allowlist or safe-mode setting appears in the records.
- **Tool calls from Perplexity.** Connector registration was confirmed. A tool call through the registered connectors was not.
- **Final restart test.** Services are listed as running with automatic start, but the finished configuration was not restarted and tested. The Tailscale "Run unattended" setting was named as a check and not confirmed. [E15]
- **Cause of the persistent scene.** After a restart the scene still held two elements, although the canvas keeps its scene in memory. The reason was not determined. [E07]
- **Connector URL handling.** The log explains the 401. It does not show why the connector sends requests to `/excalidraw/`. [E13]
- **This repository.** The documentation site, PDF and CI file were built in an environment without a package registry. `npm install` and `npm run build` were not run, and no lockfile is included. See [Publishing](publication.md).
