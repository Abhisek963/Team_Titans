import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center border border-dashed border-gray-200 rounded-xl bg-white select-none">
      <div className="h-10 w-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-gray-400 mb-3">
        {icon || <Inbox className="h-5 w-5" />}
      </div>
      <h4 className="text-sm font-semibold text-gray-900 mb-1">
        {title}
      </h4>
      <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default EmptyState;
