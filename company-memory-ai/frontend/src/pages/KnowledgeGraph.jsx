import React from 'react';

export default function KnowledgeGraph() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Knowledge Graph Explorer</h1>
        <p className="text-gray-500 text-sm mt-1">
          Interactive view of relationships between developers, modules, discussions, and commits.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-12 text-center h-[500px] flex items-center justify-center">
        <div>
          <p className="text-gray-500 font-medium text-lg">Interactive Neo4j Graph Canvas (Placeholder)</p>
          <p className="text-gray-400 text-sm mt-2">Graph visualization component will render here.</p>
        </div>
      </div>
    </div>
  );
}
