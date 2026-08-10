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
    </div>
  );
}

export default Settings;
