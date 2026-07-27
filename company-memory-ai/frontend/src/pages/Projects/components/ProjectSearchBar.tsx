import React from 'react';
import { Search } from 'lucide-react';

interface ProjectSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProjectSearchBar({ value, onChange }: ProjectSearchBarProps) {
  return (
    <div className="relative flex items-center bg-white border border-[#e5e7eb] rounded-lg px-3 py-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] focus-within:border-[#0066fe] focus-within:ring-1 focus-within:ring-[#0066fe] transition-all w-full md:w-64 select-none">
      <Search className="h-4 w-4 text-gray-400 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search"
        className="w-full ml-2.5 text-xs text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none"
      />
    </div>
  );
}

export default ProjectSearchBar;
