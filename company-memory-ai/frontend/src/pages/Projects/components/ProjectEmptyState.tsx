import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

interface ProjectEmptyStateProps {
  onClearFilters: () => void;
}

export function ProjectEmptyState({ onClearFilters }: ProjectEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-gray-200 rounded-xl bg-white select-none w-full min-h-[300px]">
      <div className="h-12 w-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 mb-4 shadow-sm">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <h4 className="text-sm font-semibold text-gray-900 mb-1.5">
        No projects match your filters
      </h4>
      <p className="text-xs text-gray-400 max-w-[280px] leading-relaxed mb-5">
        Try adjusting your search query, selecting different filter tags, or reset all filters to start fresh.
      </p>
      <button
        onClick={onClearFilters}
        className="flex items-center justify-center px-4 py-2 border border-gray-200 hover:border-gray-300 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-50/50 shadow-sm transition-all duration-150 cursor-pointer focus:outline-none"
      >
        <RotateCcw className="h-3.5 w-3.5 mr-2 text-gray-400" />
        Reset All Filters
      </button>
    </div>
  );
}

export default ProjectEmptyState;
