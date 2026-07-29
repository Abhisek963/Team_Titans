import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  type?: 'progress' | 'trend' | 'text';
  progressValue?: number;
  footerText?: string;
  className?: string;
  icon?: React.ReactNode;
  iconBgColor?: string;
  valueColor?: string;
}

export function StatCard({
  title,
  value,
  type = 'text',
  progressValue = 0,
  footerText,
  className = '',
  icon,
  iconBgColor = 'bg-blue-50 text-[#0066fe]',
  valueColor = 'text-gray-900'
}: StatCardProps) {
  if (icon) {
    return (
      <div className={`bg-white border border-[#e5e7eb] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:shadow-md transition-all duration-200 ${className} select-none flex items-stretch h-[78px] overflow-hidden`}>
        <div className={`w-[52px] shrink-0 flex items-center justify-center ${iconBgColor}`}>
          {icon}
        </div>
        <div className="flex flex-col justify-center pl-4 py-2 pr-3 min-w-0">
          <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 truncate">
            {title}
          </span>
          <span className={`text-[25px] font-black leading-none tracking-tight ${valueColor}`}>
            {value}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:shadow-md transition-all duration-200 ${className} select-none`}>
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
        {title}
      </div>
      <div className="text-2xl font-bold text-gray-900 leading-none">
        {value}
      </div>
      
      {type === 'progress' && (
        <div className="mt-3.5 w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-[#0066fe] h-1.5 rounded-full"
            style={{ width: `${progressValue}%` }}
          />
        </div>
      )}
      
      {footerText && (
        <div className="text-[9.5px] font-semibold text-gray-400 mt-2.5 leading-none">
          {footerText}
        </div>
      )}
    </div>
  );
}

export default StatCard;

