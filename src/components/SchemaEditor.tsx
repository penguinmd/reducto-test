import Editor from '@monaco-editor/react';
import type { JsonSchema } from '../types/reducto';

interface SchemaEditorProps {
  schema: JsonSchema;
  onSchemaChange: (schema: JsonSchema) => void;
  error?: string | null;
}

const DEFAULT_SCHEMA: JsonSchema = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Document title',
    },
    summary: {
      type: 'string',
      description: 'Brief summary of the document',
    },
  },
  required: ['title', 'summary'],
};

const EXAMPLE_SCHEMAS = [
  {
    name: 'Basic Info',
    schema: DEFAULT_SCHEMA,
  },
  {
    name: 'Invoice',
    schema: {
      type: 'object',
      properties: {
        invoice_number: { type: 'string', description: 'Invoice number' },
        date: { type: 'string', description: 'Invoice date' },
        total_amount: { type: 'number', description: 'Total amount due' },
        vendor_name: { type: 'string', description: 'Vendor or company name' },
        line_items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: { type: 'string' },
              quantity: { type: 'number' },
              unit_price: { type: 'number' },
            },
          },
        },
      },
      required: ['invoice_number', 'total_amount'],
    },
  },
  {
    name: 'Table Extract',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          row_data: {
            type: 'array',
            items: { type: 'string' },
          },
        },
      },
    },
  },
];

export function SchemaEditor({ schema, onSchemaChange, error }: SchemaEditorProps) {
  const handleEditorChange = (value: string | undefined) => {
    if (!value) return;
    try {
      const parsed = JSON.parse(value);
      onSchemaChange(parsed);
    } catch {
      // Invalid JSON, don't update
    }
  };

  const loadExample = (example: typeof EXAMPLE_SCHEMAS[0]) => {
    onSchemaChange(example.schema as JsonSchema);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-2 border-b bg-white">
        <span className="text-sm font-medium">Extract Schema</span>
        <div className="flex gap-1">
          {EXAMPLE_SCHEMAS.map((example) => (
            <button
              key={example.name}
              onClick={() => loadExample(example)}
              className="px-2 py-1 text-xs bg-gray-100 rounded hover:bg-gray-200"
            >
              {example.name}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="px-2 py-1 text-xs text-red-600 bg-red-50 border-b border-red-200">
          {error}
        </div>
      )}

      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="json"
          value={JSON.stringify(schema, null, 2)}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            folding: true,
            lineNumbers: 'on',
            formatOnPaste: true,
            tabSize: 2,
          }}
          theme="vs-light"
        />
      </div>
    </div>
  );
}

export { DEFAULT_SCHEMA };
