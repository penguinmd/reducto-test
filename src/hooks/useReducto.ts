import { useMutation, useQuery } from '@tanstack/react-query';
import {
  uploadFile,
  parseDocument,
  extractDocument,
  uploadAndParse,
  uploadAndExtract,
  validateApiKey,
} from '../services/reducto';
import type { ParseOptions, ExtractOptions } from '../types/reducto';

export function useApiKeyValidation() {
  return useQuery({
    queryKey: ['apiKeyValidation'],
    queryFn: validateApiKey,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });
}

export function useUpload() {
  return useMutation({
    mutationFn: uploadFile,
  });
}

export function useParse() {
  return useMutation({
    mutationFn: ({ fileId, options }: { fileId: string; options?: ParseOptions }) =>
      parseDocument(fileId, options),
  });
}

export function useExtract() {
  return useMutation({
    mutationFn: ({ fileId, options }: { fileId: string; options: ExtractOptions }) =>
      extractDocument(fileId, options),
  });
}

export function useUploadAndParse() {
  return useMutation({
    mutationFn: ({ file, options }: { file: File; options?: ParseOptions }) =>
      uploadAndParse(file, options),
  });
}

export function useUploadAndExtract() {
  return useMutation({
    mutationFn: ({ file, options }: { file: File; options: ExtractOptions }) =>
      uploadAndExtract(file, options),
  });
}
