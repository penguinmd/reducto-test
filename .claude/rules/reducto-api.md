---
paths:
  - "src/services/**"
  - "src/hooks/**"
  - "src/types/reducto.ts"
---
# Reducto API gotchas

- Upload response `file_id` already includes the `reducto://` prefix (e.g.
  `"reducto://abc123.pdf"`). Pass it straight through as `input` to `/parse` and `/extract` — do
  NOT prepend `reducto://` again, or you get a 400.
- `/parse` and `/extract` both take `{ "input": <file_id> }`, not `document_url`. Check the exact
  request-body examples in Reducto's docs rather than guessing field names.
- `ParseOptions.ocr`: only send `settings.ocr_system` when `ocr !== 'auto'` (`'force'` maps to
  `'combined'`, anything else to `'standard'`) — see `parseDocument()` in `services/reducto.ts`.
- `ParseOptions.table_output_format` / `figure_summary` map to nested `formatting.*` /
  `enhance.summarize_figures` fields, not top-level ones.
- There's no health-check endpoint. `validateApiKey()` only checks that the env var is
  present/non-empty — it never calls the API.
- Auth: `Authorization: Bearer $VITE_REDUCTO_API_KEY` on every request.
