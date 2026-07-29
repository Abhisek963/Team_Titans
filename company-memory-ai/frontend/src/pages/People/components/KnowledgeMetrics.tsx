import React from 'react';

interface KnowledgeMetricsProps {
  knowledgeScore: number;
  projectsOwnedCount: number;
  documentationLevel: string;
  riskLevel: string;
}

export function KnowledgeMetrics({
  knowledgeScore,
  projectsOwnedCount,
  documentationLevel,
  riskLevel
}: KnowledgeMetricsProps) {
  const getRiskDotColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'bg-emerald-500';
      case 'medium':
        return 'bg-amber-500';
      case 'high':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getRiskTextColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'text-emerald-700';
      case 'medium':
        return 'text-amber-700';
      case 'high':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-2 gap-y-4 gap-x-4 py-4 border-t border-b border-gray-100 my-4">
      {/* Knowledge Score */}
      <div>
        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          Knowledge Score
        </div>
        <div className="text-[17px] font-extrabold text-[#0066fe] leading-none">
          {knowledgeScore}%
        </div>
      </div>

      {/* Projects Owned */}
      <div>
        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          Projects Owned
        </div>
        <div className="text-[17px] font-extrabold text-gray-900 leading-none">
          {projectsOwnedCount}
        </div>
      </div>

      {/* Documentation */}
      <div>
        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          Documentation
        </div>
        <div className="text-[17px] font-extrabold text-gray-900 leading-none">
          {documentationLevel}
        </div>
      </div>

      {/* Risk Level */}
      <div>
        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          Risk Level
        </div>
        <div className="flex items-center text-[17px] font-extrabold text-gray-900 leading-none space-x-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${getRiskDotColor(riskLevel)} shrink-0`} />
          <span className="leading-none capitalize">{riskLevel.toLowerCase()}</span>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeMetrics;
