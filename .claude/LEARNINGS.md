# Reducto API Tester - Development Learnings

## Reducto API

### Upload Response Format
- **Issue**: 400 errors when calling `/parse` after upload
- **Root cause**: The upload endpoint returns `file_id` that already includes the `reducto://` prefix (e.g., `"reducto://abc123.pdf"`)
- **Fix**: Use `file_id` directly as the `input` field - don't add `reducto://` prefix again
- **Signpost**: Always check the actual API response format, not just the docs description

### Parse Request Format
- **Issue**: API expected `input` field, not `document_url`
- **Fix**: Use `{ "input": "reducto://..." }` format
- **Signpost**: Read the exact request body examples in API docs

## Project Setup

### react-resizable-panels v4.x API Changes
- **Issue**: The v4.x version of `react-resizable-panels` changed export names
- **Solution**: Use `Group`, `Panel`, `Separator` instead of `PanelGroup`, `Panel`, `PanelResizeHandle`
- **Also**: Use `orientation` prop instead of `direction`
- **Signpost**: When working with npm packages, always check the actual type definitions in `node_modules/[package]/dist/*.d.ts` to confirm the API

### Size Props in react-resizable-panels
- **Issue**: Initial attempt to use object syntax `{ unit: '%', value: 50 }` failed
- **Solution**: Use simple numbers (0-100 for percentages) or strings like `"50%"` for sizes
- **Signpost**: Read the actual TypeScript type definitions before guessing at prop formats

## Dependencies

- `react-pdf@7` - PDF rendering
- `@monaco-editor/react@4` - JSON editor
- `@tanstack/react-query@5` - API state management
- `react-resizable-panels@4` - Split pane layout
- `tailwindcss@3.4` - Styling
- `pdfjs-dist` - PDF.js worker

## Environment Variables

- `VITE_REDUCTO_API_KEY` - Reducto.ai API key
- See `.env.example` for template

## API Endpoints

Based on Reducto documentation:
- `POST /upload` - Upload PDF, returns `file_id`
- `POST /parse` - Parse document to structured JSON
- `POST /extract` - Extract fields matching schema
- Auth: `Authorization: Bearer $API_KEY`

## File Structure

```
src/
├── types/reducto.ts       # TypeScript interfaces
├── services/reducto.ts    # API client
├── hooks/useReducto.ts    # React Query hooks
├── components/
│   ├── FileUpload.tsx     # Drag/drop upload
│   ├── PdfViewer.tsx      # PDF.js renderer
│   ├── JsonViewer.tsx     # Monaco JSON display
│   ├── ConfigPanel.tsx    # Parse/Extract options
│   └── SchemaEditor.tsx   # Extract schema editor
└── App.tsx                # Main layout
```
