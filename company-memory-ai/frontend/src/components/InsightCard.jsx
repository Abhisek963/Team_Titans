import React from 'react';

export default function InsightCard({ tagText, tagType, time, title, description }) {
  // Helper to parse description and apply custom styling to @mentions, quoted strings, and inline code blocks
  const parseDescription = (text) => {
    if (!text) return '';
    const regex = /(@\w+|`[^`]+`|"[^"]+")/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const matchText = match[0];
      const matchIndex = match.index;

      if (matchIndex > lastIndex) {
        parts.push(text.substring(lastIndex, matchIndex));
      }

      if (matchText.startsWith('@')) {
        parts.push(
          <span key={matchIndex} className="font-semibold text-gray-900 hover:underline cursor-pointer">
            {matchText}
          </span>
        );
      } else if (matchText.startsWith('`')) {
        parts.push(
          <code key={matchIndex} className="px-1.5 py-0.5 bg-gray-100 border border-gray-200/60 rounded font-mono text-[13px] text-gray-800">
            {matchText.slice(1, -1)}
          </code>
        );
      } else if (matchText.startsWith('"')) {
        parts.push(
          <span key={matchIndex} className="font-semibold text-gray-900">
            {matchText}
          </span>
        );
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  // Determine badge colors based on tagType
  const getBadgeStyles = () => {
    switch (tagType) {
      case 'risk':
        return 'bg-red-50 text-red-600 border-red-100/50';
      case 'gap':
      default:
        return 'bg-gray-100/70 text-gray-600 border-gray-200/30';
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_20px_-3px_rgba(0,0,0,0.04)] hover:border-gray-200/60 transition-all duration-300">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <span className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-md uppercase border ${getBadgeStyles()}`}>
          {tagText}
        </span>
        <span className="text-[11px] text-gray-400 font-medium">
          {time}
        </span>
      </div>

      {/* Card Title */}
      <h3 className="text-[15px] font-bold text-gray-900 mt-4 leading-snug">
        {title}
      </h3>

      {/* Card Description */}
      <p className="text-gray-500 text-sm mt-2 leading-relaxed">
        {parseDescription(description)}
      </p>
    </div>
  );
}
