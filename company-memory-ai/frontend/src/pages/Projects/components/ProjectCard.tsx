import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link2, Sparkles, ExternalLink, History, MoreVertical, Network, GitFork, Copy, Calendar, Check } from 'lucide-react';
import { Project } from '../types/project';
import Avatar from '../../../components/ui/Avatar';
import Badge from '../../../components/ui/Badge';

interface ProjectCardProps {
  project: Project;
  onAskAI?: (project: Project) => void;
}

export function ProjectCard({ project, onAskAI }: ProjectCardProps) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${project.repository}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    setIsMenuOpen(false);
  };

  const handleOpenRepo = () => {
    window.open(`https://${project.repository}`, '_blank', 'noopener,noreferrer');
    setIsMenuOpen(false);
  };

  const handleViewGraph = () => {
    navigate('/graph');
    setTimeout(() => {
      const event = new CustomEvent('select-graph-node', { detail: { nodeId: project.id } });
      window.dispatchEvent(event);
    }, 150);
    setIsMenuOpen(false);
  };

  const handleViewTimeline = () => {
    alert(`Timeline for ${project.name}:\nCreated 6 months ago\nLast updated: ${project.lastUpdated}`);
    setIsMenuOpen(false);
  };

  // Determine health bar color
  const getHealthBarColor = () => {
    if (project.status === 'ARCHIVED') return 'bg-gray-400';
    if (project.knowledgeHealth >= 80) return 'bg-[#0066fe]';
    if (project.knowledgeHealth >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  // Determine status badge variant
  const getStatusBadge = () => {
    switch (project.status) {
      case 'ACTIVE':
        return (
          <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase border border-blue-200 bg-blue-50 text-[#0066fe] rounded select-none leading-none">
            ACTIVE
          </span>
        );
      case 'MAINTENANCE':
        return (
          <span className="inline-flex items-center px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase border border-amber-200 bg-amber-50 text-amber-700 rounded select-none leading-none">
            MAINTEN.
          </span>
        );
      case 'ARCHIVED':
        return (
          <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase border border-gray-200 bg-gray-50 text-gray-500 rounded select-none leading-none">
            ARCHIVED
          </span>
        );
      default:
        return <Badge variant="grey">{project.status}</Badge>;
    }
  };

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md hover:-translate-y-[0.5px] transition-all duration-200 select-none flex flex-col justify-between h-[208px] relative">
      
      {/* Card Content Wrapper */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        
        {/* Top Header Row: Name, Status Badge, Contributors, and More Menu */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 min-w-0 max-w-[70%]">
            <h3
              onClick={() => navigate(`/projects/${project.id}`)}
              className="text-[14px] font-bold text-gray-900 truncate leading-none cursor-pointer hover:text-[#0066fe] transition-colors"
              title={project.name}
            >
              {project.name}
            </h3>
            <div className="shrink-0 leading-none flex items-center">
              {getStatusBadge()}
            </div>
          </div>

          <div className="flex items-center space-x-1.5 shrink-0" ref={menuRef}>
            {/* Contributor Avatars overlapping */}
            {project.contributors && project.contributors.length > 0 && (
              <div className="flex -space-x-1.5 select-none">
                {project.contributors.map((contrib) => (
                  <Avatar
                    key={contrib.id}
                    initials={contrib.initials}
                    avatarColor={contrib.avatarColor}
                    title={contrib.name}
                    className="h-5.5 w-5.5 text-[8px] font-extrabold ring-2 ring-white border-none shadow-none"
                  />
                ))}
              </div>
            )}

            {/* Ellipsis Overflow Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-0.5 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors cursor-pointer focus:outline-none"
              title="More actions"
              aria-label="More actions"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {/* Dropdown Menu Popup */}
            {isMenuOpen && (
              <div className="origin-top-right absolute right-3 mt-5 w-44 rounded-lg shadow-lg bg-white border border-[#e5e7eb] z-50 focus:outline-none py-1">
                <button
                  onClick={handleViewGraph}
                  className="flex items-center w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Network className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                  View Knowledge Graph
                </button>
                <button
                  onClick={handleOpenRepo}
                  className="flex items-center w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <GitFork className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                  Open Repository
                </button>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-green-500 mr-2 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                  )}
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
                <button
                  onClick={handleViewTimeline}
                  className="flex items-center w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                  View Timeline
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Repository Link Row */}
        <div className="flex items-center space-x-1.5 text-[11px] font-medium text-gray-400 mt-1 select-none">
          <Link2 className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span className="truncate hover:text-[#0066fe] hover:underline cursor-pointer" onClick={handleOpenRepo}>
            {project.repository}
          </span>
        </div>

        {/* Description body */}
        <p className="text-[12px] text-gray-500 line-clamp-2 mt-1.5 leading-relaxed font-normal">
          {project.description}
        </p>

        {/* Tech tags list */}
        <div className="flex flex-wrap gap-1 mt-2">
          {project.technologyTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded text-[9.5px] font-semibold text-gray-500 select-none"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Health bar section */}
        <div className="mt-auto pt-2">
          <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1 select-none">
            <span>Knowledge Health</span>
            <span className="text-gray-500 font-bold">{project.knowledgeHealth}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${getHealthBarColor()}`}
              style={{ width: `${project.knowledgeHealth}%` }}
            />
          </div>
        </div>

      </div>

      {/* Card Action Footer */}
      {project.status === 'ARCHIVED' ? (
        <div className="border-t border-[#f3f4f6] shrink-0">
          <button
            onClick={handleViewTimeline}
            className="w-full flex items-center justify-center py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors cursor-pointer outline-none rounded-b-xl"
          >
            <History className="h-3.5 w-3.5 mr-1.5 text-gray-400 shrink-0" />
            History
          </button>
        </div>
      ) : (
        <div className="flex border-t border-[#f3f4f6] divide-x divide-[#f3f4f6] shrink-0 rounded-b-xl overflow-hidden">
          <button
            onClick={handleOpenRepo}
            className="w-1/2 flex items-center justify-center py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors cursor-pointer outline-none"
          >
            <ExternalLink className="h-3.5 w-3.5 mr-1.5 text-gray-400 shrink-0" />
            Open
          </button>
          <button
            onClick={() => onAskAI && onAskAI(project)}
            className="w-1/2 flex items-center justify-center py-2.5 text-xs font-semibold text-[#0066fe] hover:bg-gray-50/50 transition-colors cursor-pointer outline-none"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1.5 text-[#0066fe] shrink-0" />
            Ask AI
          </button>
        </div>
      )}

    </div>
  );
}

export default ProjectCard;
