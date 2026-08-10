import React, { useState, useEffect } from 'react';
import {
  Clock,
  TrendingUp,
  SlidersHorizontal,
  Zap,
  ExternalLink,
  ChevronDown,
  Loader2
} from 'lucide-react';
import SearchInput from '../../components/ui/SearchInput';
import QueryPills from '../../components/ui/QueryPills';
import SearchResultCard from '../../components/cards/SearchResultCard';
import Avatar from '../../components/ui/Avatar';
import {
  mockSearchResults,
  mockSuggestedQueries,
  mockAIBrief
} from '../../mocks/mockSearch';
import api from '../../services/api';

export function GlobalSearchPage() {
  const [query, setQuery] = useState('auth flow');
  const [selectedSources, setSelectedSources] = useState({
    github: true,
    slack: true,
    jira: false
  });
  const [contentType, setContentType] = useState('all');
  const [sortBy, setSortBy] = useState('Relevance');
  const [searchResults, setSearchResults] = useState(mockSearchResults);
  const [isSearching, setIsSearching] = useState(false);

  // Search backend API when query changes
  useEffect(() => {
    if (!query.trim()) return;
    const timer = setTimeout(() => {
      performSearch(query);
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsSearching(true);
    try {
      const data = await api.get(`/search?q=${encodeURIComponent(searchQuery)}`);
      if (data && data.results && data.results.length > 0) {
        const apiResults = data.results.map((r: any, idx: number) => ({
          id: r.id || `api-res-${idx}`,
          title: r.title || r.name || searchQuery,
          type: r.type || 'GitHub',
          score: Math.round((r.score || 0.9) * 100),
          repo: r.repo || 'company-memory-ai',
          author: r.author || 'Team Titans',
          date: r.date || 'Recently',
          excerpt: r.snippet || r.description || r.excerpt || 'Historical memory chunk retrieved from vector store.',
          code: r.code || null,
          tags: r.tags || ['auth', 'memory'],
          actionLabel: 'View Details',
          secondaryActionLabel: 'Trace Graph',
        }));
        setSearchResults(apiResults);
      } else {
        setSearchResults(mockSearchResults);
      }
    } catch (e) {
      setSearchResults(mockSearchResults);
    } finally {
      setIsSearching(false);
    }
  };

  // Filter search results based on user checkboxes
  const filteredResults = searchResults.filter(item => {
    if (item.type === 'ADR' && !selectedSources.github) return false;
    if (item.type === 'GitHub' && !selectedSources.github) return false;
    if (item.type === 'Slack' && !selectedSources.slack) return false;
    if (item.type === 'Jira' && !selectedSources.jira) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col min-w-0 bg-[#fcfcfc] overflow-y-auto select-none p-6">
      
      {/* 1. Centered Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mt-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Global Search
        </h1>
        <p className="text-xs md:text-sm text-gray-500 font-normal leading-relaxed">
          Unified engineering context across repositories, documentation, and communications.
        </p>

        {/* Large Reusable SearchInput */}
        <div className="relative max-w-2xl mx-auto">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Ask about code, people, documentation, incidents or architecture."
            showShortcut={true}
            shortcutText="⌘ K"
            containerClassName="mt-6"
          />
          {isSearching && (
            <div className="absolute right-12 top-8 text-[#0066fe]">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          )}
        </div>

        {/* Reusable QueryPills list */}
        <div className="pt-2">
          <QueryPills
            queries={mockSuggestedQueries}
            onQueryClick={setQuery}
            label="Suggested:"
          />
        </div>
      </div>

      {/* 2. Grid split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 items-start">
        
        {/* LEFT COLUMN: Filters */}
        <div className="lg:col-span-3 space-y-5">
          
          {/* Card: Sources check list */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between pb-1.5 border-b border-gray-50">
              <span>Sources</span>
              <SlidersHorizontal className="h-3 w-3" />
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between text-xs text-gray-600 hover:text-gray-900 cursor-pointer">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedSources.github}
                    onChange={(e) => setSelectedSources(prev => ({ ...prev, github: e.target.checked }))}
                    className="rounded text-[#0066fe] focus:ring-[#0066fe] h-3.5 w-3.5 border-gray-300"
                  />
                  <span className="font-semibold">GitHub Enterprise</span>
                </div>
                <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-1 rounded">1.2k</span>
              </label>

              <label className="flex items-center justify-between text-xs text-gray-600 hover:text-gray-900 cursor-pointer">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedSources.slack}
                    onChange={(e) => setSelectedSources(prev => ({ ...prev, slack: e.target.checked }))}
                    className="rounded text-[#0066fe] focus:ring-[#0066fe] h-3.5 w-3.5 border-gray-300"
                  />
                  <span className="font-semibold">Slack Workspaces</span>
                </div>
                <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-1 rounded">45k</span>
              </label>

              <label className="flex items-center justify-between text-xs text-gray-600 hover:text-gray-900 cursor-pointer">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedSources.jira}
                    onChange={(e) => setSelectedSources(prev => ({ ...prev, jira: e.target.checked }))}
                    className="rounded text-[#0066fe] focus:ring-[#0066fe] h-3.5 w-3.5 border-gray-300"
                  />
                  <span className="font-semibold">Jira Software</span>
                </div>
                <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-1 rounded">8.4k</span>
              </label>
            </div>
          </div>

          {/* Card: Content type */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-2">
            <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider pb-1.5 border-b border-gray-50">
              Content Type
            </div>
            
            <div className="space-y-1.5">
              {[
                { id: 'all', label: 'All Results' },
                { id: 'adr', label: 'Architecture Decisions' },
                { id: 'pr', label: 'Pull Requests' },
                { id: 'slack', label: 'Discussion Threads' }
              ].map(type => (
                <button
                  key={type.id}
                  onClick={() => setContentType(type.id)}
                  className={`w-full text-left px-2 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    contentType === type.id
                      ? 'bg-blue-50 text-[#0066fe]'
                      : 'text-gray-600 hover:bg-gray-50/50 hover:text-gray-950'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recent searches */}
          <div className="space-y-2.5 px-1">
            <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
              Recent Searches
            </span>
            <div className="space-y-2">
              <button className="flex items-center text-xs text-gray-500 hover:text-gray-900 transition-colors w-full text-left">
                <Clock className="h-3.5 w-3.5 text-gray-300 mr-2 shrink-0" />
                <span className="truncate">Auth flow OIDC staging</span>
              </button>
              <button className="flex items-center text-xs text-gray-500 hover:text-gray-900 transition-colors w-full text-left">
                <Clock className="h-3.5 w-3.5 text-gray-300 mr-2 shrink-0" />
                <span className="truncate">Kafka consumer lag docs</span>
              </button>
            </div>
          </div>

          {/* Trending questions */}
          <div className="space-y-2.5 px-1 pt-2">
            <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
              Trending Questions
            </span>
            <div className="space-y-2">
              <button className="flex items-center text-xs text-gray-500 hover:text-gray-900 transition-colors w-full text-left">
                <TrendingUp className="h-3.5 w-3.5 text-gray-300 mr-2 shrink-0" />
                <span className="truncate">How to rotate AWS keys?</span>
              </button>
              <button className="flex items-center text-xs text-gray-500 hover:text-gray-900 transition-colors w-full text-left">
                <TrendingUp className="h-3.5 w-3.5 text-gray-300 mr-2 shrink-0" />
                <span className="truncate">Service mesh latency...</span>
              </button>
            </div>
          </div>

        </div>

        {/* CENTER COLUMN: Results list */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-gray-500 border-b border-gray-100 pb-3">
            <span>
              Showing <strong className="text-gray-950 font-bold">{filteredResults.length}</strong> results for <strong className="text-[#0066fe] font-bold">"{query}"</strong>
            </span>
            
            <div className="flex items-center space-x-1">
              <span className="text-gray-400 font-medium">SORT BY:</span>
              <button
                onClick={() => setSortBy(sortBy === 'Relevance' ? 'Date' : 'Relevance')}
                className="flex items-center font-bold text-gray-800 hover:text-gray-950"
              >
                <span>{sortBy}</span>
                <ChevronDown className="h-3.5 w-3.5 ml-1 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Results grid mapping */}
          {filteredResults.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-200 rounded-xl py-12 text-center text-sm text-gray-400">
              No results match your active source filters.
            </div>
          ) : (
            filteredResults.map((result) => (
              <SearchResultCard
                key={result.id}
                title={result.title}
                type={result.type}
                score={result.score}
                repo={result.repo}
                author={result.author}
                date={result.date}
                excerpt={result.excerpt}
                code={result.code}
                tags={result.tags}
                actionLabel={result.actionLabel}
                secondaryActionLabel={result.secondaryActionLabel}
                onAction={() => alert(`Opening result: ${result.title}`)}
                onSecondaryAction={() => alert(`Invoking AI Action for: ${result.title}`)}
              />
            ))
          )}
        </div>

        {/* RIGHT COLUMN: AI Brief Panel */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-[#edf5ff] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,102,254,0.03)] space-y-5">
            
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#0066fe] uppercase tracking-wider">
                <Zap className="h-4.5 w-4.5 fill-current" />
                <span>AI Brief</span>
              </div>
              <div className="text-right">
                <div className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Confidence</div>
                <div className="text-xs font-extrabold text-[#0066fe]">{mockAIBrief.confidence}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
                Executive Summary
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                Your query matches <strong className="text-gray-900 font-semibold">ADR-042</strong> regarding OIDC implementation. Most recent discussions in <span className="text-[#0066fe] hover:underline cursor-pointer">#eng-oncall</span> suggest a redirect URI mismatch in staging.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
                Referenced Sources
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {mockAIBrief.sources.map((src, idx) => (
                  <button
                    key={idx}
                    className="px-2 py-1 bg-gray-50 border border-slate-200 hover:bg-gray-100 rounded text-[10px] text-gray-600 font-semibold transition-all flex items-center"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-2.5 w-2.5 ml-1 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
                Related People
              </h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center -space-x-1.5 mr-3">
                  {mockAIBrief.people.map((p, idx) => (
                    <Avatar
                      key={idx}
                      initials={p.initials}
                      avatarColor={p.avatarColor}
                      title={p.name}
                    />
                  ))}
                  <div className="h-7 w-7 rounded-full bg-[#0066fe] flex items-center justify-center text-white text-[9px] font-bold border border-white shrink-0 select-none">
                    +5
                  </div>
                </div>
                <div className="flex flex-col text-[10px] text-gray-500 font-semibold leading-tight text-right truncate">
                  <span>Identity Matrix</span>
                  <span>2.0 Team</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
                <span>Context Map</span>
                <ExternalLink className="h-3.5 w-3.5 text-gray-300" />
              </div>
              
              <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex items-center justify-center h-10 relative">
                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-[1px] bg-slate-200" />
                <div className="flex items-center justify-between w-full px-6 z-10">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-3 w-3 rounded-full bg-[#0066fe] ring-4 ring-blue-50" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider">
                Follow-Up Questions
              </h4>
              <div className="space-y-2">
                {mockAIBrief.followUp.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(q)}
                    className="w-full text-left p-2.5 bg-gray-50 hover:bg-gray-100/70 border border-slate-100 rounded-lg text-[10.5px] font-bold text-slate-700 leading-snug transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default GlobalSearchPage;
