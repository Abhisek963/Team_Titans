import React from 'react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Overview of captured organizational memory, connectors, and activity metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Indexed Commits</h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">12,450</p>
          <p className="text-xs text-gray-400 mt-1">Placeholder data metric</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Captured Discussions</h3>
          <p className="text-3xl font-bold text-emerald-600 mt-2">8,920</p>
          <p className="text-xs text-gray-400 mt-1">Placeholder data metric</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Knowledge Graph Nodes</h3>
          <p className="text-3xl font-bold text-violet-600 mt-2">45,100</p>
          <p className="text-xs text-gray-400 mt-1">Placeholder data metric</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Recent Memory Ingestion Activity</h2>
        <p className="text-sm text-gray-500">
          Placeholder log feed for real-time memory reconstruction.
        </p>
      </div>
    </div>
  );
}
