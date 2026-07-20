import React from 'react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Application Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Configure vector indices, LLM providers, and memory decay policies.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-6 max-w-2xl">
        <div>
          <h3 className="font-semibold text-gray-800">Primary Vector Model</h3>
          <p className="text-xs text-gray-500 mt-1">Select embedding model for semantic indexing</p>
          <select className="mt-2 w-full p-2 border border-gray-300 rounded-md text-sm" disabled>
            <option>text-embedding-3-large (OpenAI)</option>
            <option>embedding-001 (Gemini)</option>
          </select>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">Knowledge Graph Update Frequency</h3>
          <p className="text-xs text-gray-500 mt-1">Automated graph sync schedule</p>
          <select className="mt-2 w-full p-2 border border-gray-300 rounded-md text-sm" disabled>
            <option>Every 6 hours</option>
            <option>Daily at Midnight</option>
          </select>
        </div>
      </div>
    </div>
  );
}
