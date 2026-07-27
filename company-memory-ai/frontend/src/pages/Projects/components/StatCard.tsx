import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  badgeText?: string;
  badgeColor?: 'blue' | 'amber' | 'gray' | 'red';
  showProgress?: boolean;
  progressValue?: number;
  progressColor?: string;
}

export function StatCard({
  title,
  value,
  icon,
  badgeText,
  badgeColor = 'gray',
  showProgress = false,
  progressValue = 0,
  progressColor = 'bg-[#0066fe]',
}: StatCardProps) {
  const badgeStyles = {
    blue: 'text-[#0066fe] font-semibold text-xs',
    amber: 'text-[#c2410c] font-semibold text-xs', // Darker orange/brown to match the design perfectly
    gray: 'text-gray-500 font-semibold text-xs',
    red: 'text-red-500 font-semibold text-xs',
  };

  return (
    <div className="bg-[#f3f4f6]/60 border border-[#e5e7eb]/80 rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col justify-between h-[104px] w-full select-none hover:shadow-md transition-all duration-200">
      
      {/* Title & Icon Row */}
      <div className="flex justify-between items-start w-full">
        <span className="text-[12px] font-semibold text-gray-500 tracking-tight leading-none">
          {title}
        </span>
        <div className="shrink-0 leading-none">
          {icon}
        </div>
      </div>

      {/* Value & Trend Row */}
      <div className="flex items-baseline space-x-2 mt-auto w-full">
        <span className="text-2xl font-extrabold text-gray-900 leading-none tracking-tight">
          {value}
        </span>
        {badgeText && (
          <span className={`text-[11px] font-semibold leading-none select-none ${badgeStyles[badgeColor]}`}>
            {badgeText}
          </span>
        )}
      </div>

      {/* Optional Progress Bar Row */}
      {showProgress && (
        <div className="mt-2 w-full">
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${progressColor}`}
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </div>
      )}
      
    </div>
  );
}

export default StatCard;
