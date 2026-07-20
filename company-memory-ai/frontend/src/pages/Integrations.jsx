import React from 'react';

export default function Integrations() {
  const providers = [
    { name: 'GitHub', desc: 'Sync repositories, commit histories, PR reviews, and issue threads.', status: 'Disconnected' },
    { name: 'Slack', desc: 'Ingest public and private team channels, threads, and uploaded files.', status: 'Disconnected' },
    { name: 'Google Workspace / Email', desc: 'Extract developer discussions and architecture RFC emails.', status: 'Disconnected' },
    { name: 'Jira / Issue Tracker', desc: 'Link historical ticket resolution context to code commits.', status: 'Disconnected' },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
        <p className="text-gray-500 text-sm mt-1">
          Connect external data sources for automated memory extraction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providers.map((p) => (
          <div key={p.name} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{p.status}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">{p.desc}</p>
            </div>
            <button
              className="mt-6 w-full py-2 bg-gray-100 text-gray-700 font-medium text-sm rounded-md hover:bg-gray-200"
              disabled
            >
              Configure Connection (Placeholder)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
