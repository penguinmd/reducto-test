import type {
  UploadResponse,
  ParseOptions,
  ExtractOptions,
  ParseResult,
  ExtractResult,
  ApiError,
} from '../types/reducto';

const API_BASE_URL = 'https://platform.reducto.ai';

function getApiKey(): string {
  const key = import.meta.env.VITE_REDUCTO_API_KEY;
  if (!key) {
    throw new Error('VITE_REDUCTO_API_KEY environment variable is not set');
  }
  return key;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const error: ApiError = {
      error: errorData.error || 'Unknown error',
      message: errorData.message || response.statusText,
      status_code: response.status,
    };
    throw error;
  }
  return response.json();
}

export async function validateApiKey(): Promise<boolean> {
  // No health endpoint available, just check if key exists
  try {
    const key = getApiKey();
    return key.length > 0;
  } catch {
    return false;
  }
}

export async function uploadFile(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: formData,
  });

  return handleResponse<UploadResponse>(response);
}

export async function parseDocument(
  fileId: string,
  options: ParseOptions = {}
): Promise<ParseResult> {
  // fileId already includes "reducto://" prefix from upload response
  const body: Record<string, unknown> = {
    input: fileId,
  };

  // Map options to API structure
  if (options.table_output_format || options.figure_summary !== undefined) {
    body.formatting = {
      ...(options.table_output_format && { table_output_format: options.table_output_format }),
    };
    if (options.figure_summary) {
      body.enhance = { summarize_figures: true };
    }
  }

  if (options.ocr && options.ocr !== 'auto') {
    body.settings = {
      ocr_system: options.ocr === 'force' ? 'combined' : 'standard',
    };
  }

  const response = await fetch(`${API_BASE_URL}/parse`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getApiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  return handleResponse<ParseResult>(response);
}

export async function extractDocument(
  fileId: string,
  options: ExtractOptions
): Promise<ExtractResult> {
  // fileId already includes "reducto://" prefix from upload response
  const body: Record<string, unknown> = {
    input: fileId,
    schema: options.schema,
  };

  if (options.array_extract) {
    body.array_extract = options.array_extract;
  }

  const response = await fetch(`${API_BASE_URL}/extract`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getApiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  return handleResponse<ExtractResult>(response);
}

export async function uploadAndParse(
  file: File,
  options: ParseOptions = {}
): Promise<{ uploadResult: UploadResponse; parseResult: ParseResult }> {
  const uploadResult = await uploadFile(file);
  const parseResult = await parseDocument(uploadResult.file_id, options);
  return { uploadResult, parseResult };
}

export async function uploadAndExtract(
  file: File,
  options: ExtractOptions
): Promise<{ uploadResult: UploadResponse; extractResult: ExtractResult }> {
  const uploadResult = await uploadFile(file);
  const extractResult = await extractDocument(uploadResult.file_id, options);
  return { uploadResult, extractResult };
}
