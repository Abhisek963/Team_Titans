import React from 'react';

interface TabOption {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabOption[];
  activeTabId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTabId, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex border-b border-[#e5e7eb] ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2.5 text-xs font-bold select-none border-b-2 transition-all duration-150 -mb-px outline-none ${
              isActive
                ? 'border-[#0066fe] text-[#0066fe]'
                : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
