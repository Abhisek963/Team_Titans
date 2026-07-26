import React from 'react';
import {
  Lightbulb,
  ArrowRight,
  Share2,
  Bookmark,
  ListFilter,
  ArrowDownAZ
} from 'lucide-react';
import ActivityTimeline from '../../components/timeline/ActivityTimeline';
import EvidenceCard from '../../components/cards/EvidenceCard';
import { mockTimeline } from '../../mocks/mockTimeline';

export function IntelligenceCanvasPage() {
  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* 1. Prompt / Query Banner */}
      <div className="bg-[#f8fafc] border border-gray-150 rounded-xl px-5 py-3 flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.01)]">
        <div className="flex items-center space-x-3.5 flex-1 min-w-0">
          <div className="h-8.5 w-8.5 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-center shrink-0">
            <Lightbulb className="h-4.5 w-4.5 text-[#0066fe] stroke-[2]" />
          </div>
          <span className="text-xs md:text-sm font-medium text-gray-800 truncate">
            Analyze the impact of Nov 5th rate limits on the Auth Migration progress
          </span>
        </div>

        <div className="flex items-center space-x-3.5 ml-4 shrink-0">
          <kbd className="hidden sm:inline px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-bold text-gray-400">
            SHIFT + ↵
          </kbd>
          <button className="h-8 w-8 bg-[#0066fe] hover:bg-blue-600 text-white rounded-lg flex items-center justify-center shadow transition-all duration-150 active:scale-[0.98]">
            <ArrowRight className="h-4 w-4" />
          </button>
          <div className="w-px h-5 bg-gray-200" />
          <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 transition-all">
            <Share2 className="h-4 w-4" />
          </button>
          <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 transition-all">
            <Bookmark className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2. Main Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Briefing details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 tracking-wider uppercase">
            <span>Project Trajectory / Auth_V2</span>
            <div className="flex items-center text-[#0066fe]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0066fe] mr-1.5 animate-pulse" />
              <span>Live Context Enabled</span>
            </div>
          </div>

          {/* SVG Progress Timeline */}
          <div className="w-full bg-[#f8fafc]/50 border border-gray-100/70 rounded-2xl p-5 shadow-sm">
            <svg viewBox="0 0 600 80" className="w-full h-full select-none font-sans">
              <line x1="60" y1="35" x2="540" y2="35" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="60" y1="35" x2="380" y2="35" stroke="#0066fe" strokeWidth="2.5" />
              
              {/* Nodes */}
              <circle cx="60" cy="35" r="6" fill="white" stroke="#0066fe" strokeWidth="3" />
              <circle cx="220" cy="35" r="4" fill="#cbd5e1" />
              <circle cx="380" cy="35" r="6" fill="white" stroke="#ea580c" strokeWidth="3" />
              <circle cx="540" cy="35" r="4" fill="#cbd5e1" />
              
              {/* Node texts */}
              <text x="60" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0066fe">Oct 12</text>
              <text x="60" y="55" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569">Auth Start</text>
              
              <text x="220" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94a3b8">Oct 28</text>
              <text x="220" y="55" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94a3b8">Beta Launch</text>
              
              <text x="380" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ea580c">Nov 05</text>
              <text x="380" y="55" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#ea580c">Rate Limit Hit</text>
              
              <text x="540" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94a3b8">Nov 20</text>
              <text x="540" y="55" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94a3b8">Complete</text>
            </svg>
          </div>

          {/* Title & Summary Description */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight leading-snug">
              Intelligence Brief: Migration Status
            </h1>
            <p className="text-gray-500 text-xs leading-relaxed font-normal">
              Synthesis of cross-platform signals across GitHub, Jira, and internal Slack communications regarding the authentication infrastructure overhaul.
            </p>
          </div>

          {/* Activity timeline checklist */}
          <div className="bg-[#f8fafc]/75 border-l-2 border-[#0066fe] rounded-r-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-900 tracking-wide uppercase">
              Critical Path Analysis
            </h3>
            
            <ActivityTimeline events={mockTimeline} />
          </div>

          {/* Go Code Block Editor */}
          <div className="bg-[#18181b] rounded-xl p-5 border border-zinc-800 shadow-xl overflow-hidden font-mono text-[12px] leading-relaxed text-zinc-300">
            <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-zinc-800/80 select-none">
              <div className="flex items-center space-x-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/85" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/85" />
                <span className="h-3 w-3 rounded-full bg-green-500/85" />
              </div>
              <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider">
                legacy_auth_bridge.go
              </span>
            </div>
            
            <pre>
<code>
<span className="text-[#c5a5c5]">func</span> <span className="text-[#61afef]">ValidateMigrationToken</span>(<span className="text-[#e06c75]">ctx</span> <span className="text-[#56b6c2]">context.Context</span>, <span className="text-[#e06c75]">token</span> <span className="text-[#c5a5c5]">string</span>) <span className="text-[#c5a5c5]">error</span> {'{'}
{'\n'}<span className="text-zinc-500">  // TODO: Nov 05 Rate limit patch required here</span>
{'\n'}  <span className="text-[#c5a5c5]">if</span> <span className="text-[#e06c75]">err</span> := <span className="text-[#e06c75]">rlimiter</span>.<span className="text-[#61afef]">Check</span>(<span className="text-[#e06c75]">ctx</span>); <span className="text-[#e06c75]">err</span> != <span className="text-[#c5a5c5]">nil</span> {'{'}
{'\n'}    <span className="text-[#c5a5c5]">return</span> <span className="text-[#e06c75]">fmt</span>.<span className="text-[#61afef]">Errorf</span>(<span className="text-[#98c379]">"migration blocked: %w"</span>, <span className="text-[#e06c75]">err</span>)
{'\n'}  {'}'}
{'\n'}  <span className="text-zinc-500">  ...</span>
{'\n'}{'}'}
</code>
            </pre>
          </div>
        </div>

        {/* Right Column: Evidence Vault & System Context */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between select-none">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">
              Evidence Vault
            </span>
            <div className="flex items-center space-x-1.5">
              <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 transition-all">
                <ListFilter className="h-4 w-4" />
              </button>
              <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 transition-all">
                <ArrowDownAZ className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Evidence Cards Stack */}
          <div className="space-y-4">
            <EvidenceCard
              title="PR #1284 • main"
              sourceType="github"
              sourceName="GitHub Repository"
              score={98}
              excerpt="Migration strategy update: we are moving session handling logic to the edge workers to mitigate direct hits on the auth-service..."
              badgeText="Source [1]"
              metaText="SHA: a1f82b3"
            />

            <EvidenceCard
              title="#dev-auth-migration"
              sourceType="slack"
              sourceName="Slack Channel"
              score={92}
              authorInitials="JD"
              excerpt="The staging cluster 4 is now fully migrated. Persistence tests passing at 100%."
              badgeText="Source [2]"
              metaText="Today, 09:14 AM"
            />

            <EvidenceCard
              title="AUTH-882"
              sourceType="jira"
              sourceName="Jira Incident"
              score={84}
              isUrgent={true}
              excerpt="[Incident] API Rate limits triggered in production - Logs show sustained 429 errors beginning at 14:02 UTC following the v2.4.0 rollout..."
              badgeText="Source [3]"
              metaText="Priority: P0"
            />
          </div>

          {/* System Context */}
          <div className="space-y-3 select-none">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block">
              System Context
            </span>
            <div className="bg-[#f8fafc]/90 border border-gray-150 rounded-2xl p-5 shadow-sm">
              <div className="grid grid-cols-2 gap-y-5 gap-x-6">
                <div>
                  <div className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Latency</div>
                  <div className="text-xs font-bold text-gray-800">42ms</div>
                </div>
                <div>
                  <div className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Model</div>
                  <div className="text-xs font-bold text-gray-800">OMNI-RECOVERY-4</div>
                </div>
                <div>
                  <div className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Uptime</div>
                  <div className="text-xs font-bold text-gray-800">99.998%</div>
                </div>
                <div>
                  <div className="text-[8.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Reliability</div>
                  <div className="text-xs font-bold text-[#0066fe]">HIGH</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default IntelligenceCanvasPage;
