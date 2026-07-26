import React from 'react';
import { Search } from 'lucide-react';
import clsx from 'clsx';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  showShortcut?: boolean;
  shortcutText?: string;
  containerClassName?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  showShortcut = false,
  shortcutText = '⌘ K',
  containerClassName = '',
  className = '',
  ...props
}: SearchInputProps) {
  return (
    <div className={clsx(
      "relative flex items-center bg-gray-50 border border-slate-200 rounded-xl px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.015)] focus-within:border-[#0066fe] focus-within:ring-1 focus-within:ring-[#0066fe] transition-all w-full select-none",
      containerClassName
    )}>
      <Search className="h-4.5 w-4.5 text-gray-400 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          "w-full ml-3 text-xs md:text-sm text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none pr-12",
          className
        )}
        {...props}
      />
      {showShortcut && (
        <div className="absolute right-3.5 flex items-center pointer-events-none text-gray-400 font-sans">
          <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-bold leading-none select-none uppercase">
            {shortcutText}
          </kbd>
        </div>
      )}
    </div>
  );
}

export default SearchInput;
