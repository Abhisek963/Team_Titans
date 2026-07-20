import React from 'react';

export default function Chat() {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">AI Memory Assistant</h1>
        <p className="text-gray-500 text-sm mt-1">
          Ask questions about departed team members' work, historical commits, and trade-off discussions.
        </p>
      </div>

      <div className="flex-1 bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between min-h-[400px]">
        <div className="space-y-3">
          <div className="bg-indigo-50 p-3 rounded-lg max-w-lg text-sm text-indigo-900">
            <span className="font-semibold block text-indigo-700">Memory Assistant:</span>
            Hello! I can help you reconstruct context from historical GitHub commits, Slack channels, and emails. What would you like to ask?
          </div>
        </div>

        <div className="mt-4 flex space-x-2">
          <input
            type="text"
            placeholder="Why was the auth token migration done in Q3 2024?"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 text-sm"
            disabled
          />
          <button
            className="px-4 py-2 bg-indigo-600 text-white font-medium text-sm rounded-lg opacity-50 cursor-not-allowed"
            disabled
          >
            Send (Placeholder)
          </button>
        </div>
      </div>
    </div>
  );
}
