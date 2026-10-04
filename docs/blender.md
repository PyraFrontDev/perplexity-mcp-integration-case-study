---
id: blender
title: Blender
sidebar_position: 4
---

# Blender

The upstream project is [MCP for Blender](https://github.com/ahujasid/mcp-for-blender). This repository contains none of its code.

## What the records cover

Two sources mention Blender.

- The Excalidraw session shows an existing Blender route in Caddy (port 8080, SSE transport). When both tokens were replaced, the old Blender token returned 401 and the new one returned 404 on the root path. The 404 only shows that Caddy accepted the token; it says nothing about the SSE endpoint. The user later recreated the Blender connector with the new token and reported it as connected. [E11][E12]
- A separate session uses the connected Blender for a portfolio animation. [E16]

The first installation of the add-on, the first proxy start and the first registration in Perplexity are not in these records.

## Typographic Sculptor

The animation work started from three proposals. The user picked "Typographic Sculptor", answered the brief (monogram `RM`, metallic material, condensed bold type) and asked for adjacent letters with 0.5 extrusion. According to the session, a text object was created, with Arial Bold, a 0.02 bevel and a metallic Principled BSDF material.

The first plan was a WebM/MP4 export. After the user pointed out that the animation would run in Three.js, the plan changed to a GLB export with a rotation animation. Font replacement, mesh conversion, the animation and the export were listed as next steps and handed over to a new session. No `.blend` or `.glb` file is part of the records, and two summaries of the scene differ in lighting values. [E16]

## Related platform notes

The user noted that Blender stays on Windows while development tools run in WSL2. This is a design choice recorded in the session, not a tested configuration. [E17]
