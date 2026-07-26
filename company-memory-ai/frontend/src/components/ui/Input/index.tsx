import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export function Input({ label, icon, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col space-y-1.5 w-full select-none">
      {label && (
        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center bg-white border border-gray-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 rounded-lg overflow-hidden transition-all">
        {icon && <span className="pl-3 text-gray-400 shrink-0">{icon}</span>}
        <input
          className={`w-full p-2 text-xs text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none ${
            icon ? 'pl-2' : 'pl-3.5'
          } ${className}`}
          {...props}
        />
      </div>
    </div>
  );
}

export default Input;
