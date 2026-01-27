import Editor from '@monaco-editor/react';

interface JsonViewerProps {
  data: unknown;
  title?: string;
}

export function JsonViewer({ data, title }: JsonViewerProps) {
  const jsonString = data ? JSON.stringify(data, null, 2) : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reducto-result.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!data) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-2 border-b bg-white">
          <span className="text-sm font-medium">{title || 'Result'}</span>
        </div>
        <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-500">
          No results yet. Upload a PDF and run Parse or Extract.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-2 border-b bg-white">
        <span className="text-sm font-medium">{title || 'Result'}</span>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Copy
          </button>
          <button
            onClick={handleDownload}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Download
          </button>
        </div>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="json"
          value={jsonString}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 13,
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            folding: true,
            lineNumbers: 'on',
            formatOnPaste: true,
          }}
          theme="vs-light"
        />
      </div>
    </div>
  );
}
