import React from 'react';
import { FolderClosed, Users, Database, FileText, Gavel } from 'lucide-react';
import { NodeType } from '../../../types';

interface FilterItem {
  id: NodeType;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  dotColor: string;
}

const filterConfig: FilterItem[] = [
  { id: 'project', name: 'Projects', icon: FolderClosed, dotColor: 'bg-[#0066fe]' },
  { id: 'person', name: 'People', icon: Users, dotColor: 'bg-zinc-400' },
  { id: 'repo', name: 'Repos', icon: Database, dotColor: 'bg-amber-500' },
  { id: 'doc', name: 'Docs', icon: FileText, dotColor: 'bg-zinc-400' },
  { id: 'decision', name: 'Decisions', icon: Gavel, dotColor: 'bg-cyan-500' }
];

interface FiltersProps {
  activeFilters: Record<NodeType, boolean>;
  onToggleFilter: (type: NodeType) => void;
}

export function Filters({ activeFilters, onToggleFilter }: FiltersProps) {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-4 w-48 shadow-[0_4px_20px_rgba(0,0,0,0.03)] select-none">
      <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-3.5">
        Graph Filters
      </div>
      
      <div className="space-y-2">
        {filterConfig.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilters[filter.id];
          
          return (
            <button
              key={filter.id}
              onClick={() => onToggleFilter(filter.id)}
              className={`flex items-center justify-between w-full text-left px-2 py-1.5 rounded-lg transition-colors text-xs font-medium ${
                isActive
                  ? 'text-gray-800 hover:bg-gray-50'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`h-4 w-4 ${isActive ? 'text-[#0066fe]' : 'text-gray-300'}`} />
                <span>{filter.name}</span>
              </div>
              
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-150 ${
                  isActive ? filter.dotColor : 'bg-transparent border border-gray-200'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Filters;
