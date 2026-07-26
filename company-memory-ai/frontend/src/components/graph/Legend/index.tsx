import React from 'react';

export function Legend() {
  const legendConfig = [
    { label: 'Project', color: 'bg-[#eff6ff] border-[#0066fe]', text: 'Active scope' },
    { label: 'Person', color: 'bg-zinc-50 border-zinc-400', text: 'Team members' },
    { label: 'Repo', color: 'bg-[#fffbeb] border-amber-500', text: 'Services' },
    { label: 'Doc', color: 'bg-cyan-50 border-cyan-500', text: 'API guides & docs' },
    { label: 'Decision', color: 'bg-rose-50 border-rose-500', text: 'ADR outcomes' }
  ];

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-4 shadow-sm select-none">
      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
        Graph Legend
      </h4>
      <div className="flex flex-wrap gap-x-5 gap-y-3.5">
        {legendConfig.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-2">
            <span className={`h-4.5 w-4.5 rounded border-2 ${item.color} shrink-0`} />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-gray-800 leading-tight">
                {item.label}
              </span>
              <span className="text-[9px] text-gray-400 leading-none">
                {item.text}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Legend;
