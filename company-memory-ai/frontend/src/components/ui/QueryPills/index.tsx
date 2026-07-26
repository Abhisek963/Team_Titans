import React from 'react';

interface QueryPillsProps {
  queries: string[];
  onQueryClick: (query: string) => void;
  label?: string;
}

export function QueryPills({ queries, onQueryClick, label }: QueryPillsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 select-none">
      {label && (
        <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider self-center mr-1">
          {label}
        </span>
      )}
      {queries.map((q, idx) => (
        <button
          key={idx}
          onClick={() => onQueryClick(q)}
          className="px-3 py-1.5 bg-white border border-slate-200 hover:border-gray-300 hover:bg-gray-50 rounded-full text-[11px] text-gray-600 font-medium transition-all shadow-sm active:scale-[0.98] outline-none focus-visible:ring-1 focus-visible:ring-[#0066fe]"
        >
          "{q}"
        </button>
      ))}
    </div>
  );
}

export default QueryPills;
