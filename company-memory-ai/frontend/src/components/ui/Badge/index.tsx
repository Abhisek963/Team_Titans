import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'red' | 'grey' | 'green' | 'cyan';
  className?: string;
}

export function Badge({ children, variant = 'grey', className = '' }: BadgeProps) {
  const styles = {
    blue: 'bg-[#edf5ff] text-[#0066fe] border-[#dbeafe]',
    red: 'bg-[#fee2e2] text-[#dc2626] border-[#fecaca]',
    grey: 'bg-[#f3f4f6] text-[#4b5563] border-[#e5e7eb]',
    green: 'bg-[#dcfce7] text-[#15803d] border-[#bbf7d0]',
    cyan: 'bg-[#ecfeff] text-[#0891b2] border-[#cffafe]'
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase border rounded ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
export default Badge;
