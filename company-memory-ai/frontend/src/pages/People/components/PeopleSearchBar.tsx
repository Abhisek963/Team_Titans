import React from 'react';
import { Search } from 'lucide-react';

interface PeopleSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function PeopleSearchBar({ value, onChange }: PeopleSearchBarProps) {
  return (
    <div className="relative flex items-center bg-[#f1f3f5] border border-[#e5e7eb] rounded-xl px-4 py-3.5 focus-within:bg-white focus-within:border-[#0066fe] focus-within:ring-1 focus-within:ring-[#0066fe] transition-all w-full select-none shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
      <Search className="h-4.5 w-4.5 text-gray-400 shrink-0 mr-3" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, expertise, repository or technology..."
        className="w-full text-xs md:text-sm text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none"
      />
    </div>
  );
}

export default PeopleSearchBar;
