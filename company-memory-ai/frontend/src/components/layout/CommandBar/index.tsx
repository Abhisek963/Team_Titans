import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, User, FileText, HelpCircle, Code } from 'lucide-react';
import Modal from '../../ui/Modal';
import { mockNodes } from '../../../services/mockData';

interface CommandBarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
}

export function CommandBar({ isOpen, onClose, onSelectNode }: CommandBarProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const filtered = query.trim() === ''
    ? mockNodes.slice(0, 5) // Show top 5 suggestions if empty query
    : mockNodes.filter(node =>
        node.label.toLowerCase().includes(query.toLowerCase()) ||
        node.type.toLowerCase().includes(query.toLowerCase())
      );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        onSelectNode(filtered[selectedIndex].id);
        onClose();
      }
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'person': return <User className="h-4.5 w-4.5 text-zinc-500" />;
      case 'doc': return <FileText className="h-4.5 w-4.5 text-zinc-500" />;
      case 'decision': return <HelpCircle className="h-4.5 w-4.5 text-zinc-500" />;
      case 'repo': return <Code className="h-4.5 w-4.5 text-zinc-500" />;
      default: return <Sparkles className="h-4.5 w-4.5 text-zinc-500" />;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col outline-none" onKeyDown={handleKeyDown} tabIndex={0}>
        {/* Search header bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#e5e7eb]">
          <Search className="h-5 w-5 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Ask about code, people, docs or decisions..."
            className="w-full ml-3 text-[14.5px] text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[9px] font-bold text-gray-400 uppercase select-none leading-none shrink-0">
            esc
          </kbd>
        </div>

        {/* Results list */}
        <div className="max-h-[320px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-[13.5px] text-gray-400 select-none">
              No results found for "{query}"
            </div>
          ) : (
            <div className="space-y-0.5">
              <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider select-none">
                {query.trim() === '' ? 'Suggested Entities' : 'Search Results'}
              </div>
              {filtered.map((node, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={node.id}
                    onClick={() => {
                      onSelectNode(node.id);
                      onClose();
                    }}
                    className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-lg transition-colors text-[13px] ${
                      isSelected
                        ? 'bg-gray-50 text-gray-900 font-semibold'
                        : 'text-gray-600 hover:bg-gray-50/50 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center min-w-0">
                      <div className="h-6 w-6 rounded bg-gray-100 flex items-center justify-center mr-3 shrink-0">
                        {getIconForType(node.type)}
                      </div>
                      <span className="truncate">{node.label}</span>
                    </div>
                    <span className="text-[9px] text-gray-400 uppercase font-bold tracking-wider ml-2 shrink-0">
                      {node.type}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default CommandBar;
