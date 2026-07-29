import React from 'react';
import { BarChart3, AlertTriangle, Sparkles, UserCheck, Clock, ShieldAlert, BookOpen, PieChart } from 'lucide-react';
import { WorkforceInsightsData } from '../types/person';

interface WorkforceInsightsProps {
  insightsData: WorkforceInsightsData;
  onMitigate?: (bottleneckId: string) => void;
  onScheduleSync?: () => void;
}

export function WorkforceInsights({
  insightsData,
  onMitigate,
  onScheduleSync
}: WorkforceInsightsProps) {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] space-y-6 select-none">
      
      {/* Header Title */}
      <div className="flex items-center space-x-2.5 pb-3 border-b border-gray-100">
        <BarChart3 className="h-5 w-5 text-[#0066fe]" />
        <span className="font-extrabold text-base text-gray-900 tracking-tight">
          Workforce Insights
        </span>
      </div>

      {/* 1. Knowledge Bottlenecks */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <ShieldAlert className="h-3.5 w-3.5 mr-1 text-red-500" />
          Knowledge Bottlenecks
        </h4>

        {insightsData.bottlenecks.map((b) => (
          <div
            key={b.id}
            className="bg-[#feecee]/30 border border-red-200/60 rounded-xl p-3.5 space-y-2.5"
          >
            <div className="flex flex-col">
              <span className="text-[13px] font-extrabold text-red-950 leading-none mb-1">
                {b.title}
              </span>
              <span className="text-[11.5px] font-semibold text-red-700/80 leading-tight">
                Single owner: {b.owner} (Bus factor: {b.busFactor})
              </span>
            </div>
            <button
              onClick={() => onMitigate?.(b.id)}
              className="text-[11px] font-bold text-[#0066fe] hover:text-[#025bbe] hover:underline transition-all bg-transparent border-none p-0 cursor-pointer select-none leading-none outline-none"
            >
              Mitigate
            </button>
          </div>
        ))}
      </div>

      {/* 2. Critical Contributors */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <UserCheck className="h-3.5 w-3.5 mr-1 text-blue-500" />
          Critical Contributors
        </h4>

        <div className="space-y-3">
          {insightsData.criticalContributors.map((c) => (
            <div key={c.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-extrabold shrink-0 ${c.avatarColor || 'bg-blue-100 text-blue-700'}`}>
                    {c.initials}
                  </div>
                  <span className="text-xs font-bold text-gray-800 truncate">
                    {c.name}
                  </span>
                </div>
                <span className="text-[8.5px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 uppercase tracking-wider leading-none select-none">
                  {c.tag}
                </span>
              </div>
              {/* Contribution / Knowledge Progress Indicator */}
              <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden mt-1 ml-[34px]">
                <div
                  className="bg-[#0066fe] h-full rounded-full transition-all duration-300"
                  style={{ width: `${c.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. AI Recommendations */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-[#c2410c] uppercase tracking-wider flex items-center">
          <Sparkles className="h-3.5 w-3.5 mr-1 text-[#c2410c]" />
          AI Recommendations
        </h4>

        {insightsData.recommendations.map((r) => (
          <div
            key={r.id}
            className="bg-[#fefce8] border border-[#fef08a] rounded-xl p-3.5 space-y-3.5"
          >
            <p className="text-[12px] leading-relaxed text-yellow-950 font-medium">
              <strong className="font-extrabold text-yellow-900">Sarah J.</strong> is the sole owner of <code className="bg-yellow-100/80 px-1 py-0.5 rounded text-[10.5px] font-mono border border-yellow-200/50">Auth-Module-V2</code>. Suggest a pair-programming session with the platform team to distribute context.
            </p>
            <button
              onClick={onScheduleSync}
              className="w-full py-2 bg-[#9a3412] hover:bg-[#852d10] active:bg-[#70240b] text-white rounded-lg text-xs font-bold shadow-sm transition-all duration-150 cursor-pointer text-center select-none outline-none"
            >
              {r.actionText}
            </button>
          </div>
        ))}
      </div>

      {/* 4. Recently Inactive Experts */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <Clock className="h-3.5 w-3.5 mr-1 text-slate-500" />
          Recently Inactive Experts
        </h4>

        <div className="space-y-2.5">
          {insightsData.recentlyInactiveExperts.map((exp) => (
            <div
              key={exp.id}
              className="flex items-center justify-between p-2.5 rounded-lg border border-gray-100 bg-[#fafafa]/80"
            >
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-gray-800 truncate">
                  {exp.name}
                </span>
                <span className="text-[10px] font-medium text-gray-500 truncate leading-none mt-0.5">
                  {exp.role}
                </span>
              </div>
              <span className="text-[10px] font-bold text-amber-600 shrink-0 select-none">
                {exp.inactiveDays}d inactive
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Expertise Distribution */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <PieChart className="h-3.5 w-3.5 mr-1 text-teal-600" />
          Expertise Distribution
        </h4>

        <div className="space-y-2">
          {insightsData.expertiseDistribution.map((item) => (
            <div key={item.area} className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-medium">
                <span className="text-gray-700 font-semibold">{item.area}</span>
                <span className="text-gray-500 font-bold">{item.percentage}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-teal-500 h-full rounded-full"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Suggested Documentation Tasks */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <BookOpen className="h-3.5 w-3.5 mr-1 text-indigo-500" />
          Suggested Documentation Tasks
        </h4>

        <div className="space-y-2">
          {insightsData.suggestedDocsTasks.map((t) => (
            <div
              key={t.id}
              className="flex flex-col p-2.5 rounded-lg border border-gray-100 bg-[#fafafa]/80 space-y-1"
            >
              <span className="text-[11px] font-bold text-gray-800 leading-snug">
                {t.task}
              </span>
              <span className="text-[9.5px] font-mono text-gray-400 truncate">
                {t.repository}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Knowledge Risk Alerts */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">
          <AlertTriangle className="h-3.5 w-3.5 mr-1 text-amber-500" />
          Knowledge Risk Alerts
        </h4>

        <div className="space-y-2">
          {insightsData.knowledgeRiskAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start space-x-2 p-2.5 rounded-lg border ${
                alert.severity === 'high'
                  ? 'border-red-100 bg-red-50/30 text-red-900'
                  : 'border-amber-100 bg-amber-50/30 text-amber-900'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${
                alert.severity === 'high' ? 'bg-red-500' : 'bg-amber-500'
              }`} />
              <span className="text-[11px] font-semibold leading-relaxed">
                {alert.message}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default WorkforceInsights;
