import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { FilterState } from '../hooks/useProjectFilters';

interface ProjectFiltersProps {
  filters: FilterState;
  onChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onClear: () => void;
  isFiltered: boolean;
  uniqueTechs: string[];
  uniqueOwners: string[];
}

interface FilterDropdownProps {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
}

function FilterDropdown({ label, value, options, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = value && value !== 'ALL' ? `${label}: ${selectedOption?.label || value}` : label;
  const isActive = value && value !== 'ALL';

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center justify-between px-3 py-1.5 border rounded-lg text-xs font-semibold select-none transition-all duration-150 outline-none hover:bg-gray-50/80 ${
          isActive
            ? 'bg-blue-50 border-blue-200 text-[#0066fe]'
            : 'bg-white border-[#e5e7eb] text-gray-700'
        }`}
      >
        <span className="truncate max-w-[120px]">{displayLabel}</span>
        <ChevronDown className={`h-3 w-3 ml-1.5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="origin-top-left absolute left-0 mt-1.5 min-w-[140px] max-h-56 overflow-y-auto rounded-lg shadow-lg bg-white border border-[#e5e7eb] z-50 focus:outline-none py-1">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-3.5 py-1.5 text-xs transition-colors ${
                option.value === value
                  ? 'bg-blue-50 text-[#0066fe] font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectFilters({
  filters,
  onChange,
  onClear,
  isFiltered,
  uniqueTechs,
  uniqueOwners,
}: ProjectFiltersProps) {
  const statusOptions = [
    { label: 'All Statuses', value: 'ALL' },
    { label: 'Active', value: 'ACTIVE' },
    { label: 'Maintenance', value: 'MAINTENANCE' },
    { label: 'Archived', value: 'ARCHIVED' },
  ];

  const healthOptions = [
    { label: 'All Health Levels', value: 'ALL' },
    { label: 'High (≥ 80%)', value: 'HIGH' },
    { label: 'Medium (50% - 79%)', value: 'MEDIUM' },
    { label: 'Low (< 50%)', value: 'LOW' },
  ];

  const techOptions = [
    { label: 'All Technologies', value: 'ALL' },
    ...uniqueTechs.map((tech) => ({ label: tech, value: tech })),
  ];

  const ownerOptions = [
    { label: 'All Owners', value: 'ALL' },
    ...uniqueOwners.map((owner) => ({ label: owner, value: owner })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Status Filter */}
      <FilterDropdown
        label="Status"
        value={filters.status}
        options={statusOptions}
        onChange={(val) => onChange('status', val)}
      />

      {/* Owner Filter */}
      <FilterDropdown
        label="Owner"
        value={filters.owner}
        options={ownerOptions}
        onChange={(val) => onChange('owner', val)}
      />

      {/* Tech Filter */}
      <FilterDropdown
        label="Tech"
        value={filters.tech}
        options={techOptions}
        onChange={(val) => onChange('tech', val)}
      />

      {/* Health Filter */}
      <FilterDropdown
        label="Health"
        value={filters.health}
        options={healthOptions}
        onChange={(val) => onChange('health', val)}
      />

      {/* Clear Filters Button */}
      {isFiltered && (
        <button
          type="button"
          onClick={onClear}
          className="flex items-center text-xs font-semibold text-gray-400 hover:text-[#0066fe] transition-colors ml-1 cursor-pointer select-none"
        >
          <X className="h-3 w-3 mr-1 shrink-0" />
          Clear Filters
        </button>
      )}
    </div>
  );
}

export default ProjectFilters;
