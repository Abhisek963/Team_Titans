import React from 'react';
import { Sparkles } from 'lucide-react';

interface InsightCardProps {
  title: string;
  insight: string;
  source?: string;
  matchScore?: number;
}

export function InsightCard({ title, insight, source, matchScore }: InsightCardProps) {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-[#0066fe] uppercase tracking-wider">
          <Sparkles className="h-4 w-4" />
          <span>AI Insight: {title}</span>
        </div>
        {matchScore && (
          <span className="text-[10px] font-bold text-[#0066fe] bg-[#edf5ff] px-2 py-0.5 rounded border border-[#dbeafe]">
            {matchScore}% Match
          </span>
        )}
      </div>
      <p className="text-[13px] text-gray-600 italic leading-relaxed">
        "{insight}"
      </p>
      {source && (
        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
          <span>Source</span>
          <span className="text-gray-500 font-semibold">{source}</span>
        </div>
      )}
    </div>
  );
}

export default InsightCard;
