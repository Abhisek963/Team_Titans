import React from 'react';
import Badge from '../../ui/Badge';

interface EntityCardProps {
  title: string;
  type: string;
  description: string;
  onClick?: () => void;
}

export function EntityCard({ title, type, description, onClick }: EntityCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-[#e5e7eb] rounded-xl p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-150 cursor-pointer"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-sm text-gray-900">
          {title}
        </h3>
        <Badge variant="blue">{type}</Badge>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2">
        {description}
      </p>
    </div>
  );
}

export default EntityCard;
