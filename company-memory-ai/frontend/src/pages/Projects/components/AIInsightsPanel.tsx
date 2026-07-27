import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Info, AlertTriangle, UserX, ChevronRight, HelpCircle, EyeOff } from 'lucide-react';

interface AIInsightsPanelProps {
  onStartInterview?: () => void;
  onAssignOwners?: () => void;
}

export function AIInsightsPanel({ onStartInterview, onAssignOwners }: AIInsightsPanelProps) {
  const navigate = useNavigate();

  const handleStartInterviewClick = () => {
    if (onStartInterview) {
      onStartInterview();
    } else {
      alert("Starting AI interview process with contributor...");
    }
  };

  const handleAssignOwnersClick = () => {
    if (onAssignOwners) {
      onAssignOwners();
    } else {
      alert("Redirecting to project ownership assignment portal...");
    }
  };

  const handleViewDetails = (topic: string) => {
    alert(`Viewing AI insights details for: ${topic}`);
  };

  return (
    <div className="space-y-4 w-full select-none">
      
      {/* 1. AI Insights Container Panel */}
      <div className="bg-[#f3f4f6] border border-[#e5e7eb] rounded-xl p-4.5 space-y-4">
        
        {/* Header: Title and 3 NEW badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm font-bold text-gray-900">
            <Sparkles className="h-4.5 w-4.5 text-[#0066fe]" />
            <span>AI Insights</span>
          </div>
          <span className="inline-flex items-center px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-[#edf5ff] text-[#0066fe] border border-blue-100 rounded leading-none">
            3 NEW
          </span>
        </div>

        {/* Documentation Gaps Item */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 uppercase tracking-wider">
            <span>Documentation Gaps</span>
            <HelpCircle className="h-3 w-3 text-gray-400 shrink-0 cursor-pointer hover:text-gray-600" onClick={() => handleViewDetails("Documentation Gaps")} />
          </div>
          
          <div className="bg-white border border-[#e5e7eb]/80 rounded-lg p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <p className="text-xs text-gray-700 leading-normal font-normal">
              Project <span className="text-[#0066fe] font-semibold hover:underline cursor-pointer" onClick={() => navigate('/projects')}>Neural-Sync-v4</span> has 12 undocumented gRPC endpoints.
            </p>
            <div className="flex items-center justify-between mt-3 text-[10px] font-bold">
              <span className="text-red-700 font-bold uppercase tracking-wide">High Impact</span>
              <button
                onClick={() => handleViewDetails("Documentation Gaps")}
                className="text-[#0066fe] hover:underline focus:outline-none"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Knowledge Risks Item */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 uppercase tracking-wider">
            <span>Knowledge Risks</span>
            <AlertTriangle className="h-3 w-3 text-gray-400 shrink-0 cursor-pointer hover:text-gray-600" onClick={() => handleViewDetails("Knowledge Risks")} />
          </div>
          
          <div className="bg-[#fee2e2]/60 border border-rose-100 rounded-lg p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <div className="flex items-start space-x-2 text-red-900">
              <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight text-red-900">Critical Contributor Inactive</span>
                <p className="text-[11px] text-red-800 leading-relaxed font-normal mt-1.5">
                  Sarah J. (Lead Architect) has no activity in 14 days. Knowledge of <span className="font-semibold">"Auth-Module-V2"</span> is at risk.
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-3 text-[9.5px] font-bold">
              <button
                onClick={handleStartInterviewClick}
                className="text-red-700 hover:text-red-900 tracking-wide uppercase hover:underline focus:outline-none"
              >
                START INTERVIEW
              </button>
              <button
                onClick={() => handleViewDetails("Critical Contributor Inactive")}
                className="text-red-700/80 hover:text-red-950 hover:underline focus:outline-none"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Missing Owners Item */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 uppercase tracking-wider">
            <span>Missing Owners</span>
            <EyeOff className="h-3 w-3 text-gray-400 shrink-0 cursor-pointer hover:text-gray-600" onClick={() => handleViewDetails("Missing Owners")} />
          </div>
          
          <div className="bg-white border border-[#e5e7eb]/80 rounded-lg p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <p className="text-xs text-gray-700 leading-normal font-normal">
              4 archived projects have no assigned maintainer for historical queries.
            </p>
            <div className="flex items-center justify-between mt-3 text-[10px] font-bold">
              <button
                onClick={handleAssignOwnersClick}
                className="text-[#0066fe] hover:underline uppercase tracking-wide focus:outline-none"
              >
                Assign Now
              </button>
              <button
                onClick={() => handleViewDetails("Missing Owners")}
                className="text-[#0066fe] hover:underline focus:outline-none"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 2. Knowledge Graph Preview Panel */}
      <div className="bg-[#f3f4f6] border border-[#e5e7eb] rounded-xl p-4.5 flex flex-col justify-between h-[184px]">
        
        {/* SVG Node Graph Network Preview */}
        <div className="flex-1 flex items-center justify-center">
          <svg className="w-full h-16" viewBox="0 0 300 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Connection lines */}
            <path d="M60 40 L150 40 L240 40" stroke="#94a3b8" strokeWidth="1.5" strokeOpacity="0.4" />
            
            {/* Node 1 Glow and Circle */}
            <circle cx="60" cy="40" r="10" fill="#0066fe" fillOpacity="0.1" />
            <circle cx="60" cy="40" r="4.5" fill="#3b82f6" />
            
            {/* Node 2 (Center) Glow and Circle */}
            <circle cx="150" cy="40" r="14" fill="#0066fe" fillOpacity="0.15" />
            <circle cx="150" cy="40" r="7.5" fill="#3b82f6" />
            
            {/* Node 3 Glow and Circle */}
            <circle cx="240" cy="40" r="10" fill="#0066fe" fillOpacity="0.1" />
            <circle cx="240" cy="40" r="4.5" fill="#3b82f6" />
          </svg>
        </div>

        {/* Text and Button Row */}
        <div className="space-y-2 mt-auto">
          <div className="text-[10px] font-semibold text-gray-400 select-none">
            Knowledge Health Preview
          </div>
          <button
            onClick={() => navigate('/graph')}
            className="w-full bg-[#e5e7eb] hover:bg-[#d1d5db] rounded-lg py-2.5 text-xs font-semibold text-gray-700 text-center transition-all duration-150 cursor-pointer focus:outline-none flex items-center justify-center border-none shadow-none"
          >
            Explore Global Hub
          </button>
        </div>

      </div>

    </div>
  );
}

export default AIInsightsPanel;
