import { useState } from 'react';
import { Panel, Group, Separator } from 'react-resizable-panels';
import { FileUpload } from './components/FileUpload';
import { PdfViewer } from './components/PdfViewer';
import { JsonViewer } from './components/JsonViewer';
import { ConfigPanel } from './components/ConfigPanel';
import { SchemaEditor, DEFAULT_SCHEMA } from './components/SchemaEditor';
import { useApiKeyValidation, useUploadAndParse, useUploadAndExtract } from './hooks/useReducto';
import type { ParseOptions, ProcessingMethod, JsonSchema, ParseResult, ExtractResult } from './types/reducto';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [method, setMethod] = useState<ProcessingMethod>('parse');
  const [options, setOptions] = useState<ParseOptions>({
    ocr: 'auto',
    table_output_format: 'html',
    figure_summary: false,
  });
  const [schema, setSchema] = useState<JsonSchema>(DEFAULT_SCHEMA);
  const [result, setResult] = useState<ParseResult | ExtractResult | null>(null);
  const [schemaError, setSchemaError] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);

  const { data: apiKeyValid, isLoading: isValidating } = useApiKeyValidation();
  const uploadAndParse = useUploadAndParse();
  const uploadAndExtract = useUploadAndExtract();

  const isLoading = uploadAndParse.isPending || uploadAndExtract.isPending;
  const error = uploadAndParse.error || uploadAndExtract.error;

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setResult(null);
    setProcessingTime(null);
  };

  const handleRun = async () => {
    if (!file) return;

    setResult(null);
    setSchemaError(null);
    const startTime = Date.now();

    try {
      if (method === 'parse') {
        const { parseResult } = await uploadAndParse.mutateAsync({ file, options });
        setResult(parseResult);
      } else {
        try {
          JSON.stringify(schema);
        } catch {
          setSchemaError('Invalid JSON schema');
          return;
        }
        const { extractResult } = await uploadAndExtract.mutateAsync({
          file,
          options: { ...options, schema },
        });
        setResult(extractResult);
      }
      setProcessingTime(Date.now() - startTime);
    } catch {
      setProcessingTime(null);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 py-2 bg-white border-b shadow-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold text-gray-800">Reducto API Tester</h1>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isValidating
                  ? 'bg-yellow-400'
                  : apiKeyValid
                    ? 'bg-green-500'
                    : 'bg-red-500'
              }`}
            />
            <span className="text-xs text-gray-500">
              {isValidating ? 'Checking API key...' : apiKeyValid ? 'API Ready' : 'API Key Invalid'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRun}
            disabled={!file || isLoading || !apiKeyValid}
            className={`
              px-4 py-2 text-sm font-medium rounded-lg transition-colors
              ${
                !file || isLoading || !apiKeyValid
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Processing...
              </span>
            ) : (
              `Run ${method === 'parse' ? 'Parse' : 'Extract'}`
            )}
          </button>
        </div>
      </header>

      {/* Error Display */}
      {error && (
        <div className="px-4 py-2 bg-red-50 border-b border-red-200 text-red-700 text-sm">
          Error: {error instanceof Error ? error.message : 'An error occurred'}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <Group orientation="horizontal">
          {/* Left Panel - PDF and Upload */}
          <Panel id="pdf-panel" defaultSize={50} minSize={30}>
            <div className="h-full flex flex-col">
              <div className="p-3 border-b bg-white">
                <FileUpload
                  onFileSelect={handleFileSelect}
                  disabled={isLoading}
                  currentFile={file}
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <PdfViewer file={file} />
              </div>
            </div>
          </Panel>

          <Separator className="w-1 bg-gray-300 hover:bg-blue-400 transition-colors cursor-col-resize" />

          {/* Right Panel - Config and Results */}
          <Panel id="right-panel" defaultSize={50} minSize={30}>
            <Group orientation="vertical">
              {/* Config Panel */}
              <Panel id="config-panel" defaultSize={35} minSize={20}>
                <div className="h-full bg-white border-b overflow-auto">
                  <Group orientation="horizontal">
                    <Panel id="options-panel" defaultSize={50} minSize={30}>
                      <ConfigPanel
                        method={method}
                        onMethodChange={setMethod}
                        options={options}
                        onOptionsChange={setOptions}
                      />
                    </Panel>

                    {method === 'extract' && (
                      <>
                        <Separator className="w-1 bg-gray-200 hover:bg-blue-400 transition-colors cursor-col-resize" />
                        <Panel id="schema-panel" defaultSize={50} minSize={30}>
                          <SchemaEditor
                            schema={schema}
                            onSchemaChange={setSchema}
                            error={schemaError}
                          />
                        </Panel>
                      </>
                    )}
                  </Group>
                </div>
              </Panel>

              <Separator className="h-1 bg-gray-300 hover:bg-blue-400 transition-colors cursor-row-resize" />

              {/* Results Panel */}
              <Panel id="results-panel" defaultSize={65} minSize={30}>
                <div className="h-full bg-white">
                  <JsonViewer data={result} title="API Response" />
                </div>
              </Panel>
            </Group>
          </Panel>
        </Group>
      </main>

      {/* Bottom Bar */}
      <footer className="flex items-center justify-between px-4 py-2 bg-white border-t text-xs text-gray-500">
        <div className="flex items-center gap-4">
          {processingTime && <span>Processing time: {(processingTime / 1000).toFixed(2)}s</span>}
          {result && 'credits_used' in result && (
            <span>
              Credits: {result.credits_used} / {result.credits_max}
            </span>
          )}
        </div>
        <div>
          {file && <span>{file.name}</span>}
        </div>
      </footer>
    </div>
  );
}

export default App;
