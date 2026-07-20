import React from 'react';

export default function Upload() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Document Upload & Ingestion</h1>
        <p className="text-gray-500 text-sm mt-1">
          Upload PDF documentation, slack exports, email archives, or decision records for indexing.
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center bg-white">
        <p className="text-gray-600 font-medium">Drag & drop export archives or PDF documents here</p>
        <p className="text-xs text-gray-400 mt-1">Supports ZIP, PDF, Markdown, JSON, and CSV exports</p>
        <button
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
          disabled
        >
          Select File (Placeholder)
        </button>
      </div>
    </div>
  );
}
