// Reducto API Types

export interface UploadResponse {
  file_id: string;
  filename: string;
  file_type: string;
  num_pages: number;
}

export interface ParseOptions {
  ocr?: 'auto' | 'force' | 'off';
  table_output_format?: 'html' | 'markdown' | 'json';
  figure_summary?: boolean;
  chunking?: ChunkingOptions;
}

export interface ChunkingOptions {
  chunk_mode?: 'page' | 'section' | 'variable';
  max_chars?: number;
  min_chars?: number;
}

export interface ExtractOptions extends ParseOptions {
  schema: JsonSchema;
  array_extract?: 'auto' | 'force' | 'off';
}

export interface JsonSchema {
  type: 'object' | 'array';
  properties?: Record<string, SchemaProperty>;
  items?: SchemaProperty;
  required?: string[];
  description?: string;
}

export interface SchemaProperty {
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  description?: string;
  items?: SchemaProperty;
  properties?: Record<string, SchemaProperty>;
  enum?: string[];
}

export interface ParseResult {
  result: DocumentContent;
  credits_used: number;
  credits_max: number;
}

export interface DocumentContent {
  chunks: Chunk[];
  metadata?: DocumentMetadata;
}

export interface Chunk {
  content: string;
  page_numbers: number[];
  chunk_index: number;
  embedding?: number[];
  blocks?: Block[];
}

export interface Block {
  type: 'text' | 'table' | 'figure' | 'heading';
  content: string;
  bbox?: BoundingBox;
  page_number: number;
}

export interface BoundingBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DocumentMetadata {
  title?: string;
  author?: string;
  creation_date?: string;
  modification_date?: string;
  num_pages: number;
}

export interface ExtractResult {
  result: unknown;
  credits_used: number;
  credits_max: number;
}

export interface ApiError {
  error: string;
  message: string;
  status_code: number;
}

export type ProcessingMethod = 'parse' | 'extract';

export interface AppState {
  file: File | null;
  fileId: string | null;
  method: ProcessingMethod;
  parseOptions: ParseOptions;
  extractSchema: JsonSchema;
  result: ParseResult | ExtractResult | null;
  isLoading: boolean;
  error: ApiError | null;
}
