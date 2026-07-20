import React from 'react';

export default function Search() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Unified Knowledge Search</h1>
        <p className="text-gray-500 text-sm mt-1">
          Semantic vector search across commits, pull requests, Slack threads, and issues.
        </p>
      </div>

      <div className="flex space-x-3">
        <input
          type="text"
          placeholder="e.g. database migration rationale"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
        />
        <button className="px-5 py-2 bg-indigo-600 text-white font-medium rounded-lg text-sm hover:bg-indigo-700">
          Search
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 text-gray-500 text-sm">
        Search results placeholder list.
      </div>
    </div>
  );
}
