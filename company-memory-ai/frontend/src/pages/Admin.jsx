import React from 'react';

export default function Admin() {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Control Center</h1>
        <p className="text-gray-500 text-sm mt-1">Manage tenant access, sync logs, and data retention policies.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
        <h3 className="font-semibold text-gray-800">System Status</h3>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
          <span className="text-sm font-medium text-gray-700">All Scaffolding Routers Active</span>
        </div>
        <p className="text-xs text-gray-400">Admin management console placeholder.</p>
      </div>
    </div>
  );
}
