import React, { useEffect, useState } from 'react';
import { Lightbulb, Network, RefreshCw } from 'lucide-react';
import StatCard from '../../components/cards/StatCard';
import InsightCard from '../../components/cards/InsightCard';
import KnowledgeGraph from '../../components/graph/KnowledgeGraph';
import { mockInsights } from '../../mocks/mockInsights';
import { mockNodes, mockLinks } from '../../mocks/mockGraph';
import api from '../../services/api';

export function AIWorkspacePage() {
  const [stats, setStats] = useState([
    { title: 'Knowledge Coverage', value: '94.2%', type: 'progress' as const, progressValue: 94.2 },
    { title: 'Repos Indexed', value: '1,284', type: 'text' as const, footerText: '+12 repositories this week' },
    { title: 'Experts Identified', value: '42', type: 'text' as const, footerText: 'Active code owners mapped' },
    { title: 'Sync Status', value: 'Real-time', type: 'text' as const, footerText: 'Latest index sync 2m ago' }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardMetrics();
  }, []);

  const fetchDashboardMetrics = async () => {
    setLoading(true);
    try {
      const data = await api.get('/dashboard/metrics');
      if (data && data.metrics) {
        const m = data.metrics;
        setStats([
          { title: 'Knowledge Coverage', value: `${m.knowledge_coverage || 94.2}%`, type: 'progress' as const, progressValue: m.knowledge_coverage || 94.2 },
          { title: 'Repos Indexed', value: String(m.repos_indexed || 1284), type: 'text' as const, footerText: '+12 repositories this week' },
          { title: 'Experts Identified', value: String(m.experts_identified || 42), type: 'text' as const, footerText: 'Active code owners mapped' },
          { title: 'Sync Status', value: m.sync_status || 'Real-time', type: 'text' as const, footerText: 'Latest index sync just now' }
        ]);
      }
    } catch (e) {
      // Graceful fallback to default stats
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      {/* Header refresh */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <h1 className="text-xl font-bold text-gray-900">AI Intelligence Dashboard</h1>
        <button
          onClick={fetchDashboardMetrics}
          className="flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-[#0066fe] transition-colors"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Sync API Data</span>
        </button>
      </div>

      {/* 1. Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            type={stat.type}
            progressValue={stat.progressValue}
            footerText={stat.footerText}
          />
        ))}
      </div>

      {/* 2. Grid split (Insights and Graph Preview) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: AI Insights */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <Lightbulb className="h-4.5 w-4.5 text-[#0066fe]" />
            <span>AI Insights Briefing</span>
          </div>

          <div className="space-y-4">
            {mockInsights.map((insight, idx) => (
              <InsightCard
                key={idx}
                title={insight.title}
                insight={insight.description}
                source={insight.tagType === 'risk' ? 'auth-service-core' : 'payment-proxy'}
                matchScore={insight.tagType === 'risk' ? 98 : 82}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Mini Knowledge Graph */}
        <div className="lg:col-span-5 flex flex-col space-y-3.5">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <Network className="h-4.5 w-4.5 text-[#0066fe]" />
            <span>Context Map Overview</span>
          </div>

          <div className="flex-1 min-h-[380px] bg-white border border-[#e5e7eb] rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
            <KnowledgeGraph
              nodes={mockNodes.slice(0, 6)}
              links={mockLinks.slice(0, 6)}
              selectedNodeId="auth-service-core"
              onSelectNode={() => {}}
              activeFilters={{ project: true, person: true, repo: true, doc: true, decision: true }}
              onUpdateNodeCoordinates={() => {}}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default AIWorkspacePage;
