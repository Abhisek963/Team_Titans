import React from 'react';
import { Sparkles } from 'lucide-react';

interface AISummaryCardProps {
  summary: string;
  className?: string;
}

export function AISummaryCard({ summary, className = '' }: AISummaryCardProps) {
  return (
    <div className={`bg-[#f5f8ff] border border-[#e2eaff] rounded-xl p-3.5 select-none ${className}`}>
      <div className="flex items-center space-x-1.5 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider mb-1.5">
        <Sparkles className="h-3.5 w-3.5 text-[#0066fe]" />
        <span>AI Summary</span>
      </div>
      <p className="text-[11.5px] leading-[1.5] text-gray-600 font-medium">
        {summary}
      </p>
    </div>
  );
}

export default AISummaryCard;
