import React from 'react';
import { Github, Hash, Info } from 'lucide-react';
import clsx from 'clsx';

// Custom Jira SVG logo
const JiraIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-[#0052cc] fill-current shrink-0">
    <path d="M11.53 2c-.3 0-.58.14-.76.38L6.2 8.78c-.28.38-.28.91 0 1.29l4.57 6.4c.18.24.46.38.76.38h4.88c.61 0 .97-.68.61-1.18l-4.57-6.4a.78.78 0 0 1 0-1.01l4.57-6.4c.36-.5-.01-1.18-.61-1.18h-4.88zM2 11.53c0-.3.14-.58.38-.76l6.4-4.57c.38-.28.91-.28 1.29 0l6.4 4.57c.24.18.38.46.38.76v4.88c0 .61-.68.97-1.18.61l-6.4-4.57a.78.78 0 0 0-1.01 0l-6.4 4.57c-.5.36-1.18-.01-1.18-.61v-4.88z" />
  </svg>
);

interface EvidenceCardProps {
  title: string;
  sourceType: 'github' | 'slack' | 'jira';
  sourceName: string;
  score: number;
  isUrgent?: boolean;
  excerpt: string;
  authorName?: string;
  authorInitials?: string;
  badgeText: string;
  metaText?: string;
}

export function EvidenceCard({
  title,
  sourceType,
  sourceName,
  score,
  isUrgent = false,
  excerpt,
  authorInitials,
  badgeText,
  metaText
}: EvidenceCardProps) {
  
  const getIcon = () => {
    switch (sourceType) {
      case 'github':
        return (
          <div className="h-8 w-8 bg-zinc-900 rounded-lg flex items-center justify-center shrink-0 text-white mr-2.5 animate-[pulse_6s_ease-in-out_infinite]">
            <Github className="h-4.5 w-4.5 fill-current" />
          </div>
        );
      case 'slack':
        return (
          <div className="h-8 w-8 bg-purple-50 border border-purple-100 rounded-lg flex items-center justify-center text-purple-700 mr-2.5">
            <Hash className="h-4.5 w-4.5 stroke-[2.5]" />
          </div>
        );
      case 'jira':
        return (
          <div className="h-8 w-8 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-center mr-2.5">
            <JiraIcon />
          </div>
        );
      default:
        return (
          <div className="h-8 w-8 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center mr-2.5 text-gray-500">
            <Info className="h-4.5 w-4.5" />
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-md transition-all duration-200">
      {/* Card Header */}
      <div className="flex items-start justify-between select-none">
        <div className="flex items-center min-w-0">
          {getIcon()}
          <div className="min-w-0">
            <div className="text-xs font-bold text-gray-900 truncate pr-1">
              {title}
            </div>
            <div className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">
              {sourceName}
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className={clsx(
            "text-[11.5px] font-bold block",
            isUrgent ? 'text-amber-700' : 'text-[#0066fe]'
          )}>
            {score}%
          </span>
          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">
            {isUrgent ? 'Urgent' : 'Match'}
          </span>
        </div>
      </div>

      {/* Author details / Excerpt */}
      {authorInitials ? (
        <div className="flex items-start mt-4">
          <div className="h-7 w-7 rounded-full bg-[#0066fe] text-white flex items-center justify-center text-[10px] font-extrabold shrink-0 mr-3 mt-0.5 select-none">
            {authorInitials}
          </div>
          <p className="text-gray-600 text-xs leading-relaxed italic">
            "{excerpt}"
          </p>
        </div>
      ) : (
        <p className="text-gray-600 text-xs leading-relaxed italic mt-4">
          "{excerpt}"
        </p>
      )}

      {/* Footer tags */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-4 text-[9px] font-bold text-gray-400 uppercase select-none">
        <span>{metaText || ''}</span>
        <span className="text-[#0066fe] bg-blue-50 px-1.5 py-0.5 rounded">
          {badgeText}
        </span>
      </div>
    </div>
  );
}

export default EvidenceCard;
