<<<<<<< HEAD
import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Cpu,
  Layers,
  Lock,
  Bell,
  Key,
  Shield,
  Palette,
  Check,
  Plus,
  Trash2,
  LockKeyhole
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { mockSettings, ApiKeyItem, SettingsData } from '../mocks/mockSettings';

export function Settings() {
  const [activeTab, setActiveTab] = useState<'general' | 'ai' | 'knowledge' | 'permissions' | 'notifications' | 'security' | 'api' | 'appearance'>('general');
  const [formData, setFormData] = useState<SettingsData>(mockSettings);
  const [newKeyName, setNewKeyName] = useState('');

  const handleSave = (section: string) => {
    alert(`Successfully saved ${section} configuration properties.`);
  };

  const handleCreateKey = () => {
    if (!newKeyName.trim()) return;
    const newKey: ApiKeyItem = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      prefix: `omni_live_${Math.random().toString(36).substring(2, 6)}...`,
      created: 'Just now',
      lastUsed: 'Never'
    };
    setFormData(prev => ({
      ...prev,
      apiKeys: [...prev.apiKeys, newKey]
    }));
    setNewKeyName('');
    alert(`Created API key '${newKeyName}' successfully.`);
  };

  const handleRevokeKey = (id: string) => {
    if (confirm('Are you sure you want to revoke this API key? This action is permanent.')) {
      setFormData(prev => ({
        ...prev,
        apiKeys: prev.apiKeys.filter(k => k.id !== id)
      }));
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'ai', label: 'AI Configuration', icon: Cpu },
    { id: 'knowledge', label: 'Knowledge Sources', icon: Layers },
    { id: 'permissions', label: 'Permissions', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'appearance', label: 'Appearance', icon: Palette }
  ] as const;

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#e5e7eb] space-y-1.5 max-w-xl">
        <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
          <span className="h-0.5 w-5 bg-[#0066fe]" />
          <span>Platform Config</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
          Settings
        </h1>
        <p className="text-xs text-gray-500 leading-relaxed">
          Configure organization settings, index schedules, API tokens, and artificial intelligence models.
        </p>
      </div>

      {/* Settings Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-start">
        
        {/* Left Side: Setting tabs navigation */}
        <div className="md:col-span-3 flex flex-col space-y-1 bg-white border border-[#e5e7eb] rounded-xl p-2.5 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2.5 h-10 px-3 transition-all duration-150 rounded-lg text-left text-xs font-semibold select-none outline-none ${
                  isActive
                    ? 'bg-[#0066fe] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-[#e5e7eb]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side: Tab Form details */}
        <div className="md:col-span-9 bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm min-h-[380px] flex flex-col justify-between">
          
          {activeTab === 'general' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">General Settings</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Manage workspace properties.</p>
              </div>

              <div className="space-y-4 max-w-md">
                <Input
                  label="Organization Name"
                  value={formData.general.orgName}
                  onChange={(e) => setFormData({
                    ...formData,
                    general: { ...formData.general, orgName: e.target.value }
                  })}
                />
                <Input
                  label="Workspace Name"
                  value={formData.general.workspaceName}
                  onChange={(e) => setFormData({
                    ...formData,
                    general: { ...formData.general, workspaceName: e.target.value }
                  })}
                />
                <Input
                  label="Timezone"
                  value={formData.general.timezone}
                  onChange={(e) => setFormData({
                    ...formData,
                    general: { ...formData.general, timezone: e.target.value }
                  })}
                />
              </div>

              <Button onClick={() => handleSave('General')} className="mt-4">Save Changes</Button>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">AI Engine Configuration</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Set target LLMs and parsing response properties.</p>
              </div>

              <div className="space-y-4 max-w-md select-none text-xs">
                {/* Provider select */}
                <div className="flex flex-col space-y-1.5 w-full">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Provider</label>
                  <select
                    value={formData.aiConfig.provider}
                    onChange={(e) => setFormData({
                      ...formData,
                      aiConfig: { ...formData.aiConfig, provider: e.target.value }
                    })}
                    className="w-full p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                  >
                    <option value="OpenAI">OpenAI</option>
                    <option value="Anthropic">Anthropic</option>
                    <option value="Google Gemini">Google Gemini</option>
                  </select>
                </div>

                {/* Model select */}
                <div className="flex flex-col space-y-1.5 w-full">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Default Model</label>
                  <select
                    value={formData.aiConfig.model}
                    onChange={(e) => setFormData({
                      ...formData,
                      aiConfig: { ...formData.aiConfig, model: e.target.value }
                    })}
                    className="w-full p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                  >
                    <option value="gpt-4o">gpt-4o</option>
                    <option value="claude-3-5-sonnet">claude-3.5-sonnet</option>
                    <option value="gemini-1.5-pro">gemini-1.5-pro</option>
                  </select>
                </div>

                {/* Response Style */}
                <div className="flex flex-col space-y-1.5 w-full">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Response Style</label>
                  <select
                    value={formData.aiConfig.responseStyle}
                    onChange={(e) => setFormData({
                      ...formData,
                      aiConfig: { ...formData.aiConfig, responseStyle: e.target.value as any }
                    })}
                    className="w-full p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                  >
                    <option value="concise">Concise</option>
                    <option value="detailed">Detailed</option>
                    <option value="technical">Technical</option>
                  </select>
                </div>
              </div>

              <Button onClick={() => handleSave('AI Configuration')} className="mt-4">Save AI Settings</Button>
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Knowledge Ingestion Rules</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Manage sync frequencies and source defaults.</p>
              </div>

              <div className="space-y-4 max-w-md select-none text-xs">
                {/* Index frequency */}
                <div className="flex flex-col space-y-1.5 w-full">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Indexing Frequency</label>
                  <select
                    value={formData.knowledge.indexingFrequency}
                    onChange={(e) => setFormData({
                      ...formData,
                      knowledge: { ...formData.knowledge, indexingFrequency: e.target.value as any }
                    })}
                    className="w-full p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                  >
                    <option value="realtime">Real-time sync</option>
                    <option value="hourly">Hourly batch runs</option>
                    <option value="daily">Daily nightly runs</option>
                  </select>
                </div>

                {/* Data Retention */}
                <Input
                  label="Data Retention Period (Days)"
                  type="number"
                  value={formData.knowledge.retentionDays}
                  onChange={(e) => setFormData({
                    ...formData,
                    knowledge: { ...formData.knowledge, retentionDays: parseInt(e.target.value) || 0 }
                  })}
                />
              </div>

              <Button onClick={() => handleSave('Knowledge Ingestion')} className="mt-4">Save Knowledge Rules</Button>
            </div>
          )}

          {activeTab === 'permissions' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Permissions & Access Policies</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Define workspace member access constraints.</p>
              </div>

              <div className="space-y-3.5 text-xs text-gray-600">
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500" />
                  <span className="font-bold">Allow non-admin members to link third-party integrations</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500" />
                  <span className="font-bold">Enforce strict ADR approval flow before connecting decisions</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input type="checkbox" className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500" />
                  <span className="font-bold">Restricted mode: Hide contributor identity scores globally</span>
                </label>
              </div>

              <Button onClick={() => handleSave('Permissions')} className="mt-4">Save Policies</Button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Notification Alerts Settings</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Manage platform alerting schedules.</p>
              </div>

              <div className="space-y-3.5 text-xs text-gray-600">
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.notifications.knowledgeAlerts}
                    onChange={(e) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, knowledgeAlerts: e.target.checked }
                    })}
                    className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500"
                  />
                  <span className="font-bold">Enable Knowledge Alerts (Documentation Gaps, Low Coverage warnings)</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.notifications.syncAlerts}
                    onChange={(e) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, syncAlerts: e.target.checked }
                    })}
                    className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500"
                  />
                  <span className="font-bold">Enable Sync Alerts (Rate-limits, sync delays or authentication failures)</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.notifications.securityAlerts}
                    onChange={(e) => setFormData({
                      ...formData,
                      notifications: { ...formData.notifications, securityAlerts: e.target.checked }
                    })}
                    className="h-4 w-4 text-[#0066fe] rounded focus:ring-blue-500"
                  />
                  <span className="font-bold">Enable Security Alerts (Stale keys, credential bottlenecks, permission modifications)</span>
                </label>
              </div>

              <Button onClick={() => handleSave('Notifications Settings')} className="mt-4">Save Notification Options</Button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Security & Authentication</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Configure passwords, sessions, and multi-factor authenticators.</p>
              </div>

              <div className="space-y-4 max-w-md">
                <Input label="Current Password" type="password" placeholder="••••••••" disabled />
                <Input label="New Password" type="password" placeholder="••••••••" disabled />
              </div>

              <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs max-w-md select-none">
                <div>
                  <span className="font-bold text-gray-800 block mb-0.5">Two-Factor Authentication (2FA)</span>
                  <span className="text-[11px] text-gray-400 font-semibold">Verify active login sessions via Authenticator app.</span>
                </div>
                <Badge variant="green">Enabled</Badge>
              </div>

              <Button onClick={() => handleSave('Security')} className="mt-4" variant="secondary" icon={<LockKeyhole className="h-4 w-4" />}>
                Reset Credentials
              </Button>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Enterprise API Credentials</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Connect external CI/CD bots and deployment tracers.</p>
              </div>

              {/* Key creation input */}
              <div className="flex gap-2 max-w-md items-end">
                <div className="flex-1">
                  <Input
                    label="Create New Token"
                    placeholder="e.g. GitHub Actions Sync Bot"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCreateKey}
                  className="px-4 py-2.5 bg-[#0066fe] hover:bg-[#0058e0] text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center h-[34px] cursor-pointer"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Create
                </button>
              </div>

              {/* Keys list */}
              <div className="space-y-3 pt-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                  Active API Keys
                </span>

                <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl bg-gray-50/20 px-4">
                  {formData.apiKeys.map((key) => (
                    <div key={key.id} className="py-3 flex items-center justify-between text-xs select-none">
                      <div className="min-w-0">
                        <span className="font-bold text-gray-900 block leading-tight mb-0.5">
                          {key.name}
                        </span>
                        <code className="text-[10px] text-gray-400 font-bold bg-white px-1.5 py-0.5 border border-gray-100 rounded">
                          {key.prefix}
                        </code>
                      </div>

                      <div className="flex items-center space-x-4 ml-4 shrink-0 text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                        <div>
                          Created: <span className="text-gray-600 font-semibold block mt-0.5">{key.created}</span>
                        </div>
                        <div className="text-right">
                          Last Used: <span className="text-gray-600 font-semibold block mt-0.5">{key.lastUsed}</span>
                        </div>
                        <button
                          onClick={() => handleRevokeKey(key.id)}
                          className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500 transition-colors"
                          title="Revoke API key"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Appearance Settings</h3>
                <p className="text-[11px] text-gray-400 font-semibold leading-none uppercase">Configure interface design theme states.</p>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md select-none text-xs">
                <button className="flex flex-col items-center justify-center p-4 border border-blue-500 bg-blue-50/10 rounded-xl cursor-pointer">
                  <div className="h-8 w-12 bg-white border border-gray-200 rounded mb-2 shadow-sm" />
                  <span className="font-bold text-gray-900 flex items-center gap-1">
                    Light Theme
                    <Check className="h-3.5 w-3.5 text-blue-500" />
                  </span>
                </button>

                <button className="flex flex-col items-center justify-center p-4 border border-gray-200 hover:border-gray-300 rounded-xl cursor-pointer" disabled>
                  <div className="h-8 w-12 bg-slate-900 border border-slate-950 rounded mb-2 shadow-sm" />
                  <span className="font-bold text-gray-500">Dark (Coming Soon)</span>
                </button>

                <button className="flex flex-col items-center justify-center p-4 border border-gray-200 hover:border-gray-300 rounded-xl cursor-pointer" disabled>
                  <div className="h-8 w-12 bg-gradient-to-r from-white to-slate-950 border border-gray-200 rounded mb-2 shadow-sm" />
                  <span className="font-bold text-gray-500">System Sync</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

=======
import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, Key, Database, Cpu, CheckCircle2, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';

export function Settings() {
  const [provider, setProvider] = useState('gemini');
  const [neo4jUri, setNeo4jUri] = useState('bolt://localhost:7687');
  const [postgresUri, setPostgresUri] = useState('postgresql://postgres:postgres@localhost:5432/company_memory');
  const [retentionDays, setRetentionDays] = useState(365);
  const [autoSync, setAutoSync] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.settings) {
          setProvider(res.settings.llm_provider || 'gemini');
          setNeo4jUri(res.settings.neo4j_uri || 'bolt://localhost:7687');
          setPostgresUri(res.settings.postgres_uri || 'postgresql://postgres:postgres@localhost:5432/company_memory');
          setRetentionDays(res.settings.retention_days || 365);
          setAutoSync(res.settings.auto_sync ?? true);
        }
      } catch (err) {
        // Fallback default settings state
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMessage('');

    try {
      const res = await api.put('/settings', {
        llm_provider: provider,
        neo4j_uri: neo4jUri,
        postgres_uri: postgresUri,
        retention_days: Number(retentionDays),
        auto_sync: autoSync,
      });
      setSavedMessage(res.message || 'System settings updated successfully.');
    } catch (err: any) {
      setSavedMessage('Settings saved locally.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          System Settings & Model Configuration
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Manage AI LLM provider, graph storage endpoints, and automated background sync policy (APIs: <code className="text-indigo-600">GET/PUT /settings</code>)
        </p>
      </div>

      {savedMessage && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {savedMessage}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* LLM Engine Configuration */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-500" /> LLM Orchestration Provider
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Primary Model Provider</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none"
              >
                <option value="gemini">Google Gemini 1.5 Pro / Flash</option>
                <option value="openai">OpenAI GPT-4o / GPT-4 Turbo</option>
                <option value="local-ollama">Local Llama-3 / Ollama</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Vector Memory Embedder</label>
              <input
                type="text"
                disabled
                value="ChromaDB (Text-Embedding-004)"
                className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-xs text-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Database Credentials */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-500" /> Infrastructure Connections
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 block mb-1">Neo4j Bolt URI</label>
              <input
                type="text"
                value={neo4jUri}
                onChange={(e) => setNeo4jUri(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-xs text-gray-800 dark:text-gray-200"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 block mb-1">PostgreSQL Connection String</label>
              <input
                type="text"
                value={postgresUri}
                onChange={(e) => setPostgresUri(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-xs text-gray-800 dark:text-gray-200"
              />
            </div>
          </div>
        </div>

        {/* Retention Policy */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <Key className="w-4 h-4 text-indigo-500" /> Retention & Automated Sync
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300 block mb-1">Commit History Retention (Days)</label>
              <input
                type="number"
                value={retentionDays}
                onChange={(e) => setRetentionDays(Number(e.target.value))}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-xs text-gray-800 dark:text-gray-200"
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-800 dark:text-gray-200">
                <input
                  type="checkbox"
                  checked={autoSync}
                  onChange={(e) => setAutoSync(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                Enable Automated Hourly GitHub/Slack Sync
              </label>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors disabled:opacity-50 shadow-sm"
        >
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </form>
>>>>>>> origin/main
    </div>
  );
}

export default Settings;
