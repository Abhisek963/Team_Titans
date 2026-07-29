import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { PeopleFilterState } from '../hooks/usePeopleFilters';

interface PeopleFiltersProps {
  filters: PeopleFilterState;
  onChange: <K extends keyof PeopleFilterState>(key: K, value: PeopleFilterState[K]) => void;
  onClear: () => void;
  isFiltered: boolean;
  uniqueTeams: string[];
  uniqueRoles: string[];
  uniqueExpertise: string[];
  uniqueTechnologies: string[];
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
        className={`inline-flex items-center justify-between px-3 py-1.5 border rounded-lg text-xs font-semibold select-none transition-all duration-150 outline-none hover:bg-gray-50/80 cursor-pointer ${
          isActive
            ? 'bg-blue-50 border-blue-200 text-[#0066fe]'
            : 'bg-white border-[#e5e7eb] text-gray-700'
        }`}
      >
        <span className="truncate max-w-[150px]">{displayLabel}</span>
        <ChevronDown className={`h-3.5 w-3.5 ml-1.5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="origin-top-left absolute left-0 mt-1.5 min-w-[160px] max-h-60 overflow-y-auto rounded-lg shadow-lg bg-white border border-[#e5e7eb] z-50 focus:outline-none py-1">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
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

export function PeopleFilters({
  filters,
  onChange,
  onClear,
  isFiltered,
  uniqueTeams,
  uniqueRoles,
  uniqueExpertise,
  uniqueTechnologies,
}: PeopleFiltersProps) {
  const teamOptions = [
    { label: 'All Teams', value: 'ALL' },
    ...uniqueTeams.map((t) => ({ label: t, value: t })),
  ];

  const roleOptions = [
    { label: 'All Roles', value: 'ALL' },
    ...uniqueRoles.map((r) => ({ label: r, value: r })),
  ];

  const expertiseOptions = [
    { label: 'All Expertise', value: 'ALL' },
    ...uniqueExpertise.map((e) => ({ label: e, value: e })),
  ];

  const riskOptions = [
    { label: 'All Risk Levels', value: 'ALL' },
    { label: 'High', value: 'HIGH' },
    { label: 'Medium', value: 'MEDIUM' },
    { label: 'Low', value: 'LOW' },
  ];

  const techOptions = [
    { label: 'All Tech / Repos', value: 'ALL' },
    ...uniqueTechnologies.map((tech) => ({ label: tech, value: tech })),
  ];

  const statusOptions = [
    { label: 'All Statuses', value: 'ALL' },
    { label: 'Active', value: 'ACTIVE' },
    { label: 'Busy', value: 'BUSY' },
    { label: 'Inactive', value: 'INACTIVE' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Team Filter */}
      <FilterDropdown
        label="Team"
        value={filters.team}
        options={teamOptions}
        onChange={(val) => onChange('team', val)}
      />

      {/* Role Filter */}
      <FilterDropdown
        label="Role"
        value={filters.role}
        options={roleOptions}
        onChange={(val) => onChange('role', val)}
      />

      {/* Expertise Filter */}
      <FilterDropdown
        label="Expertise"
        value={filters.expertise}
        options={expertiseOptions}
        onChange={(val) => onChange('expertise', val)}
      />

      {/* Knowledge Risk Filter */}
      <FilterDropdown
        label="Knowledge Risk"
        value={filters.risk}
        options={riskOptions}
        onChange={(val) => onChange('risk', val)}
      />

      {/* Repository / Tech Filter */}
      <FilterDropdown
        label="Repository"
        value={filters.repository}
        options={techOptions}
        onChange={(val) => onChange('repository', val)}
      />

      {/* Status Filter */}
      <FilterDropdown
        label="Status"
        value={filters.status}
        options={statusOptions}
        onChange={(val) => onChange('status', val)}
      />

      {/* Clear Filters Button */}
      {isFiltered && (
        <>
          <span className="text-gray-300 text-sm mx-1 hidden sm:inline">|</span>
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-bold text-[#0066fe] hover:text-[#025bbe] hover:underline transition-all cursor-pointer select-none"
          >
            Clear all filters
          </button>
        </>
      )}
    </div>
  );
}

export default PeopleFilters;
