import type { ParseOptions, ProcessingMethod } from '../types/reducto';

interface ConfigPanelProps {
  method: ProcessingMethod;
  onMethodChange: (method: ProcessingMethod) => void;
  options: ParseOptions;
  onOptionsChange: (options: ParseOptions) => void;
}

export function ConfigPanel({
  method,
  onMethodChange,
  options,
  onOptionsChange,
}: ConfigPanelProps) {
  return (
    <div className="p-4 space-y-4">
      {/* Method Toggle */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Method</label>
        <div className="flex rounded-lg overflow-hidden border border-gray-300">
          <button
            className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
              method === 'parse'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => onMethodChange('parse')}
          >
            Parse
          </button>
          <button
            className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
              method === 'extract'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => onMethodChange('extract')}
          >
            Extract
          </button>
        </div>
      </div>

      {/* OCR Option */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">OCR Mode</label>
        <select
          value={options.ocr || 'auto'}
          onChange={(e) =>
            onOptionsChange({ ...options, ocr: e.target.value as 'auto' | 'force' | 'off' })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="auto">Auto</option>
          <option value="force">Force</option>
          <option value="off">Off</option>
        </select>
      </div>

      {/* Table Output Format */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Table Output Format
        </label>
        <select
          value={options.table_output_format || 'html'}
          onChange={(e) =>
            onOptionsChange({
              ...options,
              table_output_format: e.target.value as 'html' | 'markdown' | 'json',
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="html">HTML</option>
          <option value="markdown">Markdown</option>
          <option value="json">JSON</option>
        </select>
      </div>

      {/* Figure Summary */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="figure-summary"
          checked={options.figure_summary || false}
          onChange={(e) =>
            onOptionsChange({ ...options, figure_summary: e.target.checked })
          }
          className="h-4 w-4 text-blue-500 rounded border-gray-300 focus:ring-blue-500"
        />
        <label htmlFor="figure-summary" className="text-sm text-gray-700">
          Generate figure summaries
        </label>
      </div>
    </div>
  );
}
