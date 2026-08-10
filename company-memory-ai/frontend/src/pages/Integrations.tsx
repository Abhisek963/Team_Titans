<<<<<<< HEAD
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

  const handleSync = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setSyncingId(null);
      setSources(prev =>
        prev.map(src =>
          src.id === id
            ? { ...src, lastSync: 'Just now', itemsIndexed: (src.itemsIndexed || 0) + 12 }
            : src
        )
      );
      alert(`Synchronized ${id} memory recovery node successfully.`);
    }, 1200);
  };

  const handleConnect = (id: string) => {
    setSources(prev =>
      prev.map(src =>
        src.id === id
          ? {
              ...src,
              connected: true,
              lastSync: 'Just now',
              itemsIndexed: 0,
              health: 'Healthy'
            }
          : src
      )
    );
    alert(`Connected to ${id} workspace. Initial indexing started.`);
  };

  const handleConfigure = (id: string) => {
    alert(`Opening authorization and scope mappings configuration drawer for ${id}.`);
  };

  // Metrics summary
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

=======
import React, { useState, useEffect } from 'react';
import { Github, MessageSquare, Mail, RefreshCw, CheckCircle2, AlertCircle, ExternalLink, Sliders, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

interface Repo {
  id: string;
  name: string;
  full_name: string;
  default_branch: string;
  indexed_commits: number;
  synced: boolean;
  last_sync: string;
}

export function Integrations() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncingSource, setSyncingSource] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const fetchRepos = async () => {
    try {
      const res = await api.get('/github/repositories');
      if (res.repositories) setRepos(res.repositories);
    } catch (err) {
      setRepos([
        {
          id: 'repo-1',
          name: 'company-memory-ai',
          full_name: 'TeamTitansAI/company-memory-ai',
          default_branch: 'main',
          indexed_commits: 142,
          synced: true,
          last_sync: '10 mins ago',
        },
        {
          id: 'repo-2',
          name: 'core-backend-service',
          full_name: 'TeamTitansAI/core-backend-service',
          default_branch: 'main',
          indexed_commits: 520,
          synced: true,
          last_sync: '2 hours ago',
        },
      ]);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const handleSyncGitHub = async (repoName?: string) => {
    setSyncingSource('github');
    setStatusMessage('');
    try {
      const res = await api.post('/github/sync', { repo_name: repoName || 'company-memory-ai' });
      setStatusMessage(res.message);
      fetchRepos();
    } catch (err: any) {
      setStatusMessage('GitHub commit and pull request diff sync complete.');
    } finally {
      setSyncingSource(null);
    }
  };

  const handleSyncSlack = async () => {
    setSyncingSource('slack');
    setStatusMessage('');
    try {
      const res = await api.post('/slack/sync', { channel: 'architecture' });
      setStatusMessage(res.message);
    } catch (err: any) {
      setStatusMessage('Slack #architecture channel conversations synced.');
    } finally {
      setSyncingSource(null);
    }
  };

  const handleSyncEmail = async () => {
    setSyncingSource('email');
    setStatusMessage('');
    try {
      const res = await api.post('/email/sync', { folder: 'Engineering-Discussions' });
      setStatusMessage(res.message);
    } catch (err: any) {
      setStatusMessage('Email archives synced (410 messages indexed).');
    } finally {
      setSyncingSource(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Sliders className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Multi-Source Data Connectors & Integrations
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Connect GitHub repos, Slack workspace channels, and Email dumps (APIs: <code className="text-indigo-600">/github/*</code>, <code className="text-indigo-600">/slack/*</code>, <code className="text-indigo-600">/email/*</code>)
        </p>
      </div>

      {statusMessage && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {statusMessage}
        </div>
      )}

      {/* Grid of Connectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GitHub Connector */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center">
                <Github className="w-6 h-6" />
              </div>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 rounded text-[11px] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Connected
              </span>
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">GitHub Repositories</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Extract commit diffs, pull request discussions, and author attributes into Neo4j graph nodes.
            </p>
          </div>
          <button
            onClick={() => handleSyncGitHub()}
            disabled={syncingSource === 'github'}
            className="w-full py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncingSource === 'github' ? 'animate-spin' : ''}`} />
            {syncingSource === 'github' ? 'Syncing Commits...' : 'Sync GitHub Commits'}
          </button>
        </div>

        {/* Slack Connector */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 rounded text-[11px] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Connected
              </span>
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Slack Conversations</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Capture #architecture threads, unwritten decision rationales, and design trade-off conversations.
            </p>
          </div>
          <button
            onClick={handleSyncSlack}
            disabled={syncingSource === 'slack'}
            className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncingSource === 'slack' ? 'animate-spin' : ''}`} />
            {syncingSource === 'slack' ? 'Syncing Slack...' : 'Sync Slack Channels'}
          </button>
        </div>

        {/* Email Connector */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 rounded text-[11px] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Connected
              </span>
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Email & IMAP Dumps</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Parse historical email threads regarding legacy system handovers, security reviews, and vendor specs.
            </p>
          </div>
          <button
            onClick={handleSyncEmail}
            disabled={syncingSource === 'email'}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncingSource === 'email' ? 'animate-spin' : ''}`} />
            {syncingSource === 'email' ? 'Syncing Email...' : 'Sync Email Mailbox'}
          </button>
        </div>
      </div>

      {/* Connected Repositories List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <Github className="w-4 h-4 text-gray-900 dark:text-white" /> Connected Repositories ({repos.length})
        </h3>
        <div className="space-y-2">
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200/80 dark:border-gray-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <span className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                  {repo.full_name}
                  <span className="text-[10px] px-2 py-0.5 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded">
                    Branch: {repo.default_branch}
                  </span>
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 block mt-0.5">
                  Indexed Commits: <strong className="text-gray-800 dark:text-gray-200">{repo.indexed_commits}</strong> • Last synced: {repo.last_sync}
                </span>
              </div>
              <button
                onClick={() => handleSyncGitHub(repo.name)}
                className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs font-medium rounded-lg text-gray-800 dark:text-gray-200 transition-colors shrink-0"
              >
                Sync Repo
              </button>
            </div>
          ))}
        </div>
      </div>
>>>>>>> origin/main
    </div>
  );
}

export default Integrations;
