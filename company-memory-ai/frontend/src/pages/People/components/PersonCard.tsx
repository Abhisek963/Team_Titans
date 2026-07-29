import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical, MessageSquare, Sparkles, User, Network, FileText, Copy, Mail } from 'lucide-react';
import { Person } from '../types/person';
import AISummaryCard from './AISummaryCard';
import KnowledgeMetrics from './KnowledgeMetrics';

interface PersonCardProps {
  person: Person;
  onAskAI?: (person: Person) => void;
  onViewProfile?: (person: Person) => void;
}

export function PersonCard({ person, onAskAI, onViewProfile }: PersonCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const getStatusDotColor = (status: string) => {
    switch (status.toUpperCase()) {
      case 'ACTIVE':
        return 'bg-emerald-500';
      case 'BUSY':
        return 'bg-amber-500';
      case 'INACTIVE':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getBadgeStyle = (badgeColor?: string) => {
    if (badgeColor === 'blue') {
      return 'bg-blue-50 border border-blue-200 text-[#0066fe]';
    } else if (badgeColor === 'orange') {
      return 'bg-orange-50 border border-orange-200 text-[#c2410c]';
    }
    return 'bg-gray-50 border border-gray-200 text-gray-600';
  };

  const handleMenuAction = (action: string) => {
    setIsMenuOpen(false);
    alert(`Action: ${action} for ${person.name}`);
  };

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-200 flex flex-col justify-between select-none relative group">
      
      {/* Top Header Section */}
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3.5 min-w-0">
          {/* Avatar Photo or Initials */}
          {person.avatarUrl ? (
            <img
              src={person.avatarUrl}
              alt={person.name}
              className="h-[52px] w-[52px] rounded-full object-cover shrink-0 border border-gray-100"
            />
          ) : (
            <div className={`h-[52px] w-[52px] rounded-full flex items-center justify-center font-extrabold text-[17px] shrink-0 border border-gray-100 ${person.avatarColor || 'bg-blue-100 text-blue-700'}`}>
              {person.initials}
            </div>
          )}

          {/* Name & Role Details */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center flex-wrap gap-1.5">
              <span className="font-extrabold text-base text-gray-900 leading-tight">
                {person.name}
              </span>
              {person.badgeText && (
                <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded tracking-wide leading-none select-none uppercase ${getBadgeStyle(person.badgeColor)}`}>
                  {person.badgeText}
                </span>
              )}
            </div>
            
            <p className="text-[11.5px] font-medium text-gray-500 mt-1 leading-normal">
              {person.role} • {person.team}
            </p>
          </div>
        </div>

        {/* Overflow Action Button Menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer select-none"
            aria-label="More options"
          >
            <MoreVertical className="h-4.5 w-4.5" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-1 w-48 rounded-xl shadow-lg bg-white border border-[#e5e7eb] z-50 py-1 origin-top-right focus:outline-none">
              <button
                onClick={() => handleMenuAction('View Knowledge Graph')}
                className="flex items-center w-full px-3.5 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Network className="h-4 w-4 mr-2.5 text-gray-400" />
                View Knowledge Graph
              </button>
              <button
                onClick={() => handleMenuAction('View Contributions')}
                className="flex items-center w-full px-3.5 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <FileText className="h-4 w-4 mr-2.5 text-gray-400" />
                View Contributions
              </button>
              <button
                onClick={() => handleMenuAction('Copy Profile URL')}
                className="flex items-center w-full px-3.5 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Copy className="h-4 w-4 mr-2.5 text-gray-400" />
                Copy Profile
              </button>
              <button
                onClick={() => handleMenuAction('Send Message')}
                className="flex items-center w-full px-3.5 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Mail className="h-4 w-4 mr-2.5 text-gray-400" />
                Message
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Status Badges Row */}
      <div className="flex items-center space-x-2 mt-2 ml-[66px]">
        {/* Status Dot */}
        <span className={`h-2.5 w-2.5 rounded-full ${getStatusDotColor(person.status)} shrink-0`} />
        
        {/* Main Status Badge */}
        <span className="text-[9.5px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 uppercase tracking-wide leading-none">
          {person.statusLabel}
        </span>

        {/* Secondary Sub Status Badge if exists */}
        {person.statusSubLabel && (
          <span className="text-[9.5px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 uppercase tracking-wide leading-none">
            {person.statusSubLabel}
          </span>
        )}
      </div>

      {/* Primary Expertise Section */}
      <div className="mt-4">
        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          Primary Expertise
        </div>
        <div className="text-[15px] font-bold text-gray-900 leading-none">
          {person.primaryExpertise}
        </div>
      </div>

      {/* AI Summary Block */}
      <AISummaryCard summary={person.aiSummary} className="mt-4" />

      {/* Technology Chips */}
      <div className="flex flex-wrap gap-1.5 mt-3.5">
        {person.technologies.map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-semibold px-2.5 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-md transition-colors border border-gray-100/50"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Metrics 2x2 Grid */}
      <KnowledgeMetrics
        knowledgeScore={person.knowledgeScore}
        projectsOwnedCount={person.projectsOwnedCount}
        documentationLevel={person.documentationLevel}
        riskLevel={person.riskLevel}
      />

      {/* Frequently Collaborates With Section */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col min-w-0">
          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
            Frequently Collaborates With
          </div>
          <div className="flex items-center space-x-1.5">
            {/* Overlapping Avatar Group */}
            <div className="flex -space-x-1.5 overflow-hidden">
              {person.collaborators.map((c) => (
                <div
                  key={c.id}
                  title={c.name}
                  className={`h-6.5 w-6.5 rounded-full border border-white flex items-center justify-center text-[9px] font-extrabold shrink-0 ${c.avatarColor || 'bg-slate-200 text-slate-700'}`}
                >
                  {c.initials}
                </div>
              ))}
            </div>
            {/* Collaborators helper text */}
            <span className="text-[10.5px] font-semibold text-gray-400 ml-1">
              {person.sharedProjectsCount} Shared Projects
            </span>
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button
          onClick={() => onAskAI?.(person)}
          className="flex items-center justify-center px-4 py-2 bg-[#0066fe] hover:bg-[#0265d2] active:bg-[#025bbe] text-white rounded-lg text-xs font-bold shadow-sm transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0066fe]/50"
        >
          <Sparkles className="h-3.5 w-3.5 mr-1.5 shrink-0" />
          Ask AI
        </button>
        <button
          onClick={() => onViewProfile?.(person)}
          className="flex items-center justify-center px-4 py-2 bg-white hover:bg-gray-50 active:bg-gray-100 border border-[#e5e7eb] text-gray-700 rounded-lg text-xs font-bold shadow-sm transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0066fe]/50"
        >
          View Profile
        </button>
      </div>

    </div>
  );
}

export default PersonCard;
