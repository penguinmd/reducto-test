---
paths:
  - "src/App.tsx"
  - "src/components/**"
---
# UI layer gotchas

- `react-resizable-panels` is on v4.x here, which renamed its exports: use `Group`, `Panel`,
  `Separator` (not `PanelGroup` / `PanelResizeHandle` from older docs or tutorials). `Group`
  takes an `orientation="horizontal" | "vertical"` prop, not `direction`.
- `Panel` sizes (`defaultSize`, `minSize`) are plain numbers 0–100 (percent) or a `"50%"` string —
  not the `{ unit, value }` object some versions/examples use. When in doubt, check
  `node_modules/react-resizable-panels/dist/*.d.ts` for the actual prop types rather than guessing.
- PDF rendering is `react-pdf` — check `package.json` for the installed major, it has moved fast
  across versions. The pdf.js worker is pointed at the unpkg CDN in `PdfViewer.tsx`
  (`pdfjs.GlobalWorkerOptions.workerSrc = .../pdfjs-dist@${pdfjs.version}/...`), derived from the
  installed `pdfjs-dist` version — keep `react-pdf` and `pdfjs-dist` in sync if you bump either.
- `JsonViewer` and `SchemaEditor` both use `@monaco-editor/react`. `JsonViewer` is read-only;
  `SchemaEditor` parses on every keystroke and silently ignores invalid JSON until it's valid
  again (no inline error shown from the editor itself — errors surface via the `error` prop from
  the caller in `App.tsx`).
