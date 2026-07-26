import React from 'react';
import { FolderClosed, User, Clock, FileText, Code2, Sparkles, MessageSquare, MoreVertical } from 'lucide-react';
import Badge from '../../ui/Badge';
import Button from '../../ui/Button';

interface SearchResultCardProps {
  title: string;
  type: string;
  score: number;
  repo: string;
  author: string;
  date: string;
  excerpt?: string;
  code?: string;
  language?: string;
  tags?: string[];
  actionLabel?: string;
  secondaryActionLabel?: string;
  onAction?: () => void;
  onSecondaryAction?: () => void;
}

export function SearchResultCard({
  title,
  type,
  score,
  repo,
  author,
  date,
  excerpt,
  code,
  language = 'typescript',
  tags = [],
  actionLabel = 'Open',
  secondaryActionLabel = 'Ask AI',
  onAction,
  onSecondaryAction
}: SearchResultCardProps) {
  
  // Highlight query term "auth flow" inside the text excerpt
  const highlightTerm = (text: string, term: string = 'auth flow') => {
    const parts = text.split(new RegExp(`(${term})`, 'gi'));
    return parts.map((part, idx) => 
      part.toLowerCase() === term.toLowerCase()
        ? <span key={idx} className="bg-blue-50 text-[#0066fe] font-semibold px-0.5 rounded">{part}</span>
        : part
    );
  };

  const isCode = !!code;

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-md transition-all duration-200 space-y-4">
      {/* Header Info */}
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3.5 min-w-0">
          <div className="h-8 w-8 rounded bg-gray-100 flex items-center justify-center shrink-0">
            {isCode ? (
              <Code2 className="h-4.5 w-4.5 text-gray-500" />
            ) : (
              <FileText className="h-4.5 w-4.5 text-gray-500" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <h3 className="font-semibold text-sm text-gray-900 truncate pr-1">
                {title}
              </h3>
              <span className="inline-block px-1.5 py-0.5 bg-gray-50 border border-gray-200 text-[8.5px] font-bold text-gray-500 rounded uppercase shrink-0 leading-none">
                {type}
              </span>
            </div>
            
            <div className="flex items-center space-x-3.5 text-[10px] text-gray-400 font-medium mt-1.5 flex-wrap gap-y-1 select-none">
              <span className="flex items-center">
                <FolderClosed className="h-3 w-3 mr-1" />
                {repo}
              </span>
              <span className="flex items-center">
                <User className="h-3 w-3 mr-1" />
                {author}
              </span>
              <span className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {date}
              </span>
            </div>
          </div>
        </div>

        {/* Score indicator */}
        <div className="text-right shrink-0 select-none">
          <div className="text-[10px] font-bold text-[#0066fe] leading-none mb-1">
            {score}% MATCH
          </div>
          <div className="w-16 bg-gray-100 rounded-full h-1 overflow-hidden ml-auto">
            <div 
              className={`h-1 rounded-full ${score > 90 ? 'bg-[#0066fe]' : 'bg-gray-400'}`} 
              style={{ width: `${score}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Code Editor block or text Quote Block */}
      {code ? (
        <div className="bg-[#18181b] rounded-lg p-4 font-mono text-[11px] leading-relaxed text-zinc-300 overflow-x-auto shadow-inner relative border border-zinc-800">
          <span className="absolute top-2.5 right-3 text-[8.5px] font-bold uppercase tracking-wider text-zinc-600 select-none">
            {language}
          </span>
          <pre><code>{code}</code></pre>
        </div>
      ) : excerpt ? (
        <div className="bg-[#f8fafc]/55 border-l-2 border-[#0066fe] rounded-r-lg p-4 font-medium text-[13px] text-gray-600 leading-relaxed italic">
          "{highlightTerm(excerpt)}"
        </div>
      ) : null}

      {/* Tags list */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 select-none">
          {tags.map((tag) => (
            <Badge key={tag} variant="grey" className="text-[8.5px] border-none font-bold text-gray-500 bg-gray-100">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-50 select-none">
        <div className="flex items-center space-x-2">
          <Button
            variant="primary"
            onClick={onAction}
            className="px-3 py-1.5 text-xs font-bold"
          >
            {actionLabel}
          </Button>
          
          <Button
            variant="secondary"
            onClick={onSecondaryAction}
            className="px-3 py-1.5 text-xs font-bold"
            icon={isCode ? <Sparkles className="h-3 w-3 text-gray-500" /> : <MessageSquare className="h-3 w-3 text-gray-500" />}
          >
            {secondaryActionLabel}
          </Button>
        </div>

        <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-700 transition-colors">
          <MoreVertical className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  );
}

export default SearchResultCard;
