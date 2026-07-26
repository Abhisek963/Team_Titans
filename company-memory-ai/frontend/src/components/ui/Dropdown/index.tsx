import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  label?: string;
}

export function Dropdown({ options, selectedValue, onChange, label }: DropdownProps) {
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

  const selectedOption = options.find(opt => opt.value === selectedValue);

  return (
    <div className="relative inline-block text-left select-none" ref={dropdownRef}>
      {label && (
        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex justify-between items-center w-full px-3 py-2 bg-white border border-[#e5e7eb] rounded-lg text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none"
        >
          <span>{selectedOption?.label || 'Select option'}</span>
          <ChevronDown className="h-4 w-4 text-gray-400 ml-2 shrink-0" />
        </button>
      </div>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-1 w-40 rounded-lg shadow-lg bg-white border border-[#e5e7eb] z-40 focus:outline-none">
          <div className="py-1">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 text-xs transition-colors ${
                  option.value === selectedValue
                    ? 'bg-gray-50 text-gray-900 font-bold'
                    : 'text-gray-600 hover:bg-gray-50/50 hover:text-gray-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
