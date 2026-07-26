import React from 'react';

interface AvatarProps {
  initials: string;
  avatarColor?: string; // e.g. bg-blue-600, etc.
  className?: string;
  title?: string;
}

export function Avatar({ initials, avatarColor = 'bg-zinc-500', className = '', title }: AvatarProps) {
  return (
    <div
      title={title}
      className={`h-7 w-7 rounded-full flex items-center justify-center text-white text-[10px] font-extrabold border border-white shadow-sm ring-1 ring-gray-100 shrink-0 ${avatarColor} ${className}`}
    >
      {initials}
    </div>
  );
}
export default Avatar;
