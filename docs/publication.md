---
id: publication
title: Publishing checklist
sidebar_position: 13
---

# Publishing checklist

The repository was created as private. Complete these steps before changing its visibility.

1. Read every page, the PDF and the SVG for tokens, host names, user names, local paths and scene content.
2. Run `npm install` on a machine with registry access and commit the generated `package-lock.json`.
3. Run `npm run check` and `npm run build`. Open the built site at desktop and phone widths and navigate it with the keyboard.
4. Compare the PDF with the Markdown pages. Both come from the same files in `docs/`.
5. Choose a licence. A common split is CC BY 4.0 for the text and MIT for the site code. The upstream projects keep their own licences. No licence file is included yet.
6. Check the Git history for anything that should not be there. Deleting a file in a later commit does not remove it from history.
7. Enable GitHub Pages only after the above. The workflow in `.github/workflows` runs checks and a build; it does not deploy.
