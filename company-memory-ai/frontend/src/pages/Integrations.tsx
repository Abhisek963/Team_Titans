import React, { useState } from 'react';
import {
  Github,
  Slack,
  FolderOpen,
  BookOpen,
  Kanban,
  FileText,
  Mail,
  RefreshCw,
  Sliders,
  Plus,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle
} from 'lucide-react';
import StatCard from '../components/cards/StatCard';
import InsightCard from '../components/cards/InsightCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import api from '../services/api';
import { mockIntegrations, mockSourceHealthInsights, Integration } from '../mocks/mockIntegrations';

export function Integrations() {
  const [sources, setSources] = useState<Integration[]>(mockIntegrations);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const getSourceIcon = (id: string) => {
    const className = "h-5 w-5";
    switch (id) {
      case 'github':
        return <Github className={className} />;
      case 'slack':
        return <Slack className={className} />;
      case 'google-drive':
        return <FolderOpen className={className} />;
      case 'notion':
        return <BookOpen className={className} />;
      case 'jira':
        return <Kanban className={className} />;
      case 'confluence':
        return <FileText className={className} />;
      case 'email':
        return <Mail className={className} />;
      default:
        return <HelpCircle className={className} />;
    }
  };

  const handleSync = async (id: string) => {
    setSyncingId(id);
    try {
      let res: any;
      if (id === 'github') {
        res = await api.post('/github/sync', { repo_name: 'company-memory-ai' });
      } else if (id === 'slack') {
        res = await api.post('/slack/sync', { channel: 'architecture' });
      } else if (id === 'email') {
        res = await api.post('/email/sync', { folder: 'Engineering-Discussions' });
      }
      setSources(prev =>
        prev.map(src =>
          src.id === id
            ? { ...src, lastSync: 'Just now', itemsIndexed: (src.itemsIndexed || 0) + 18 }
            : src
        )
      );
      if (res?.demo_mode) {
        alert(`Demo mode — connect credentials to enable live synchronization.\n\nSet ${id.toUpperCase()}_TOKEN in backend/.env to activate live ingestion.`);
      } else {
        alert(`Synchronized ${id} memory recovery node successfully.`);
      }
    } catch (err: any) {
      alert(`Failed to sync ${id}: ${err.message}`);
    } finally {
      setSyncingId(null);
    }
  };

  const handleConnect = async (id: string) => {
    try {
      let res: any;
      if (id === 'github') {
        res = await api.post('/github/connect', { organization: 'TeamTitansAI' });
      } else if (id === 'slack') {
        res = await api.post('/slack/connect', { workspace_name: 'Vibeforge' });
      } else if (id === 'email') {
        res = await api.post('/email/connect', { server: 'imap.vibeforge.ai' });
      }
      if (res?.demo_mode) {
        alert(`Demo mode — connect credentials to enable live synchronization.\n\nTo enable live ${id} data, add credentials to backend/.env and restart the backend.`);
        return;
      }
      setSources(prev =>
        prev.map(src =>
          src.id === id
            ? { ...src, connected: true, lastSync: 'Just now', itemsIndexed: 0, health: 'Healthy' }
            : src
        )
      );
      alert(`Connected to ${id} workspace. Initial indexing started.`);
    } catch (err: any) {
      alert(`Failed to connect to ${id}: ${err.message}`);
    }
  };

  const handleConfigure = (id: string) => {
    alert(`Opening authorization and scope mappings configuration drawer for ${id}.`);
  };

  const connectedCount = sources.filter(s => s.connected).length;
  const totalItems = sources.reduce((acc, s) => acc + (s.itemsIndexed || 0), 0);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full pb-4 border-b border-[#e5e7eb]">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Connection Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            Sources
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Connect the systems where your organization's knowledge lives. Manage index schedules, sync health, and ingest repositories.
          </p>
        </div>

        <Button icon={<Plus className="h-4 w-4" />} onClick={() => alert('Custom Webhook integration wizard...')}>
          Custom Source
        </Button>
      </div>

      {/* Index Status Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Sources Connected" value={`${connectedCount} / ${sources.length}`} type="text" footerText="Active sync integrations" />
        <StatCard title="Documents Indexed" value="12,482" type="text" footerText="Processed company files" />
        <StatCard title="Messages Indexed" value={`${totalItems.toLocaleString()}`} type="text" footerText="Total synced database events" />
        <StatCard title="Sync Status" value="Optimal" type="text" footerText="Platform-wide indexing health" />
      </div>

      {/* Main Grid: Left Connected Cards, Right AI health insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left: Sources Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Knowledge Sources
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((source) => {
              const isSyncing = syncingId === source.id;
              return (
                <div key={source.id} className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm flex flex-col justify-between h-[230px] hover:shadow-md transition-all duration-200">
                  <div>
                    {/* Top Row: Icon & Status Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-10 w-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-gray-700 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                        {getSourceIcon(source.id)}
                      </div>
                      
                      {source.connected ? (
                        <div className="flex items-center space-x-1.5">
                          {source.health === 'Healthy' && (
                            <Badge variant="green">Connected</Badge>
                          )}
                          {source.health === 'Delayed' && (
                            <Badge variant="cyan">Delayed</Badge>
                          )}
                          {source.health === 'Degraded' && (
                            <Badge variant="blue">Degraded</Badge>
                          )}
                        </div>
                      ) : (
                        <Badge variant="grey">Not connected</Badge>
                      )}
                    </div>

                    {/* Title and description */}
                    <h3 className="text-[14px] font-bold text-gray-900 mb-1 leading-none">
                      {source.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {source.description}
                    </p>
                  </div>

                  {/* Sync Metrics details */}
                  {source.connected && (
                    <div className="mt-2 py-2 border-t border-b border-gray-50 grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <div>
                        Last Sync:{' '}
                        <span className="text-gray-600 block font-semibold mt-0.5">{source.lastSync}</span>
                      </div>
                      <div className="text-right">
                        Indexed:{' '}
                        <span className="text-gray-600 block font-semibold mt-0.5">
                          {source.itemsIndexed?.toLocaleString()} items
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons Row */}
                  <div className="mt-3.5 flex items-center justify-end space-x-2">
                    {source.connected ? (
                      <>
                        <button
                          onClick={() => handleConfigure(source.id)}
                          className="flex items-center justify-center p-2 border border-gray-200 hover:bg-gray-50 rounded-lg text-xs font-semibold text-gray-600 bg-white shadow-sm transition-all duration-150 cursor-pointer outline-none focus:ring-1 focus:ring-blue-500"
                          title="Configure integration settings"
                        >
                          <Sliders className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleSync(source.id)}
                          disabled={isSyncing}
                          className="flex items-center justify-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 rounded-lg text-xs font-semibold shadow-sm transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${isSyncing ? 'animate-spin' : ''}`} />
                          {isSyncing ? 'Syncing...' : 'Sync Now'}
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleConnect(source.id)}
                        className="w-full flex items-center justify-center px-4 py-2 bg-[#0066fe] hover:bg-[#0058e0] text-white rounded-lg text-xs font-semibold shadow-sm transition-all duration-150 cursor-pointer outline-none"
                      >
                        Connect Source
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: AI Insights */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <Sparkles className="h-4.5 w-4.5 text-[#0066fe]" />
            <span>Knowledge Source Health</span>
          </div>

          <div className="space-y-4">
            {mockSourceHealthInsights.map((insight, idx) => (
              <InsightCard
                key={idx}
                title={insight.title}
                insight={insight.description}
                source={insight.status === 'healthy' ? 'sync-scheduler' : 'indexer-pool'}
                matchScore={insight.status === 'healthy' ? 100 : 85}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default Integrations;
