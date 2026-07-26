import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function StatsCard({ title, value, type, footerText, progressValue }) {
  return (
    <div className="bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 flex flex-col justify-between h-[136px] w-full shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
      {/* Title */}
      <div className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">
        {title}
      </div>

      {/* Main Value */}
      <div className="text-[28px] font-bold text-gray-900 mt-2.5 mb-3 leading-none">
        {value}
      </div>

      {/* Footer Element */}
      <div className="w-full mt-auto">
        {type === 'progress' && (
          <div className="w-full bg-slate-200/70 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-[#0265d2] h-full rounded-full transition-all duration-500"
              style={{ width: `${progressValue || 0}%` }}
            ></div>
          </div>
        )}

        {type === 'trend' && (
          <div className="flex items-center text-xs font-semibold text-[#16a34a]">
            <ArrowUpRight className="h-4.5 w-4.5 mr-0.5 shrink-0 stroke-[2.5]" />
            <span>{footerText}</span>
          </div>
        )}

        {type === 'text' && (
          <div className="text-xs text-gray-400 font-medium">
            {footerText}
          </div>
        )}
      </div>
    </div>
  );
}
