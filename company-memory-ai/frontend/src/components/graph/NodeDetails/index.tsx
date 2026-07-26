import React from 'react';
import { X, ArrowRight, Lightbulb, ExternalLink, Info } from 'lucide-react';
import { NodeDetailsData } from '../../../types';
import Badge from '../../ui/Badge';
import Avatar from '../../ui/Avatar';
import Button from '../../ui/Button';

interface NodeDetailsProps {
  data: NodeDetailsData | null;
  onClose: () => void;
  onAskQuestion?: (question: string) => void;
}

export function NodeDetails({ data, onClose, onAskQuestion }: NodeDetailsProps) {
  if (!data) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center select-none">
        <div className="h-12 w-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-gray-400 mb-4">
          <Info className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-gray-900 mb-1">No Entity Selected</h3>
        <p className="text-xs text-gray-500 max-w-[220px]">
          Select any node in the knowledge graph to view real-time intelligence reports and insights.
        </p>
      </div>
    );
  }

  // Helper to parse markdown-like bold syntax: **text**
  const renderFormattedDescription = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-bold text-gray-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  // Map entity node types to friendly display names and badge variants
  const getBadgeVariant = (type: string): 'blue' | 'red' | 'grey' | 'green' | 'cyan' => {
    switch (type) {
      case 'repo': return 'blue';
      case 'project': return 'green';
      case 'person': return 'grey';
      case 'doc': return 'cyan';
      case 'decision': return 'red';
      default: return 'grey';
    }
  };

  const getEntityTypeName = (type: string): string => {
    switch (type) {
      case 'repo': return 'Service';
      case 'project': return 'Project';
      case 'person': return 'Contributor';
      case 'doc': return 'Document';
      case 'decision': return 'Decision / ADR';
      default: return 'Entity';
    }
  };

  return (
    <div className="h-full flex flex-col justify-between bg-white select-none">
      
      {/* Scrollable details wrapper */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Header (Badge & Close icon) */}
        <div className="flex items-center justify-between">
          <Badge variant={getBadgeVariant(data.type)}>
            Entity: {getEntityTypeName(data.type)}
          </Badge>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Title and description */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            {data.title}
          </h2>
          <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal">
            {renderFormattedDescription(data.description)}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-lg p-3">
            <div className="text-xl font-bold text-[#0066fe]">
              {data.projectsCount}
            </div>
            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">
              Projects
            </div>
          </div>
          
          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-lg p-3">
            <div className="text-xl font-bold text-[#0066fe]">
              {data.documentsCount}
            </div>
            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">
              Documents
            </div>
          </div>
        </div>

        {/* Contributors List */}
        {data.contributors && data.contributors.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Active Contributors
            </h4>
            <div className="flex items-center space-x-1.5">
              {data.contributors.map((contrib) => (
                <Avatar
                  key={contrib.id}
                  initials={contrib.initials}
                  avatarColor={contrib.avatarColor}
                  title={contrib.name}
                />
              ))}
              {/* Add contributor mock button */}
              <button className="h-7 w-7 rounded-full border border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-400 transition-colors">
                <span className="text-xs font-semibold">+</span>
              </button>
            </div>
          </div>
        )}

        {/* AI Report Card */}
        {data.summary && (
          <div className="bg-[#eff6ff]/70 border border-[#dbeafe] rounded-xl p-5 relative space-y-4">
            {/* Sparkle/Lightbulb Icon absolute */}
            <div className="absolute top-4 right-4">
              <Lightbulb className="h-4.5 w-4.5 text-[#0066fe] opacity-80" />
            </div>
            
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
                AI Intelligence Report
              </div>
              <p className="text-[13px] text-slate-700 italic leading-relaxed">
                "{data.summary}"
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge variant="red" className="text-[8.5px] px-1.5 py-0.5 font-bold">
                Risk: {data.risk}
              </Badge>
              <Badge variant="grey" className="text-[8.5px] px-1.5 py-0.5 font-bold text-gray-600 bg-gray-100 border-none uppercase">
                Reasoning: {data.reasoning}
              </Badge>
            </div>
          </div>
        )}

        {/* Ask Omni AI questions */}
        {data.questions && data.questions.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Ask Omni AI
            </h4>
            <div className="space-y-2">
              {data.questions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => onAskQuestion?.(question)}
                  className="flex items-center justify-between w-full text-left px-3.5 py-2.5 bg-white border border-[#e5e7eb] rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors group"
                >
                  <span>{question}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-gray-800 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Primary Action Button (Fixed Bottom) */}
      <div className="p-4 border-t border-[#e5e7eb]">
        <Button
          fullWidth
          icon={<ExternalLink className="h-4 w-4" />}
          onClick={() => alert(`Opening entity workspace for ${data.title}`)}
        >
          {data.actions[0] || 'Open Entity Workspace'}
        </Button>
      </div>

    </div>
  );
}

export default NodeDetails;
