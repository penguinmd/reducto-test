# reducto-test

A React/Vite dev tool for testing the Reducto document-parsing API: upload a PDF, run Parse or
Extract against it, and inspect the JSON result live. Single-page app, no backend, no routing.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — typecheck (`tsc -b`) then production build
- `npm run lint` — eslint
- `npm run preview` — preview the production build

## Environment

- `VITE_REDUCTO_API_KEY` — Reducto.ai API key, required. Copy `.env.example` to `.env.local` and
  set it. Without it, `services/reducto.ts` throws and the UI shows "API Key Invalid".
- Get a key at https://platform.reducto.ai

## Architecture

- `src/App.tsx` — owns all top-level state (selected file, method, parse options, schema, result)
  and lays out the UI with `react-resizable-panels`: PDF + upload on the left, config/schema +
  JSON results on the right.
- `src/services/reducto.ts` — thin fetch wrapper around the Reducto API. Exposes `uploadFile`,
  `parseDocument`, `extractDocument`, and convenience `uploadAndParse` / `uploadAndExtract`.
- `src/hooks/useReducto.ts` — React Query hooks wrapping the service functions (`useUpload`,
  `useParse`, `useExtract`, `useUploadAndParse`, `useUploadAndExtract`, `useApiKeyValidation`).
- `src/types/reducto.ts` — all Reducto API request/response types plus app state shape.
- `src/components/` — `FileUpload` (drag/drop), `PdfViewer` (react-pdf), `ConfigPanel` (parse
  options), `SchemaEditor` (Monaco JSON-schema editor, used for Extract), `JsonViewer` (Monaco
  read-only result viewer with copy/download).

## Reducto API essentials

- Base URL `https://platform.reducto.ai`; auth via `Authorization: Bearer $VITE_REDUCTO_API_KEY`.
- Endpoints used: `POST /upload`, `POST /parse`, `POST /extract`.
- Request/response shape gotchas (field names, prefix handling) live in
  `.claude/rules/reducto-api.md` — auto-loads when editing `src/services/**` or `src/hooks/**`.

## UI layer

- The resizable layout uses `react-resizable-panels` v4, whose API differs meaningfully from
  older docs/tutorials online. See `.claude/rules/ui.md` — auto-loads when editing `src/App.tsx`
  or `src/components/**`.

## Learnings & Rules

- Path-specific gotchas live in `.claude/rules/`: `reducto-api.md` (API client/hooks/types),
  `ui.md` (App.tsx + components).
- Cross-cutting notes (workflow, project history) live in `.claude/LEARNINGS.md`, imported below.
- New friction: add it to the matching rules file if path-specific, otherwise to LEARNINGS.md.
  Prune stale entries on sight — verify against the code before trusting an old note.

@.claude/LEARNINGS.md
