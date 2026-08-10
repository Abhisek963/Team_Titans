import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, Database, ExternalLink, GitCommit, MessageSquare, Shield, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: Array<{
    id: string;
    source: string;
    title: string;
    snippet: string;
    author: string;
    url?: string;
  }>;
  relatedNodes?: Array<{ id: string; label: string; name: string }>;
}

export function Chat() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-init',
      sender: 'ai',
      text: 'Hello! I am **Company Memory AI**. Ask me anything about legacy features, historical decisions, commit diffs, or author attributes across your organization.',
      timestamp: 'Just now',
    },
  ]);

  const handleSend = async (customQuery?: string) => {
    const promptToSubmit = customQuery || query;
    if (!promptToSubmit.trim() || loading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: promptToSubmit,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setQuery('');
    setLoading(true);

    try {
      const res = await api.post('/chat', { query: promptToSubmit, model: 'gemini-1.5-pro' });
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: res.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations,
        relatedNodes: res.related_nodes,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      // Fallback AI response
      const fallbackMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `**Memory Recovery Analysis for:** "${promptToSubmit}"\n\nBased on indexed commits and Slack discussions, Marcus Vance & Sarah Chen authored the primary architecture for this component. The session persistence layer was updated to reduce latency.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [
          {
            id: 'c-fallback',
            source: 'Slack',
            title: '#architecture - Session Cache Tradeoffs',
            snippet: 'Marcus Vance: Migrated session cache to Memcached to optimize memory overhead under high concurrency.',
            author: 'Marcus Vance',
            url: '#',
          },
        ],
        relatedNodes: [
          { id: 'n-1', label: 'Technology', name: 'Memcached' },
          { id: 'n-2', label: 'Person', name: 'Marcus Vance' },
        ],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] max-w-6xl mx-auto p-4 md:p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            AI Institutional Memory Chat
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Query historic operational decisions, code reviews, and author context (API: <code className="text-indigo-600 dark:text-indigo-400">POST /chat</code>)
          </p>
        </div>
        <button
          onClick={() => setMessages([messages[0]])}
          className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg flex items-center gap-1.5 transition-colors border border-gray-200 dark:border-gray-700"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Clear Chat
        </button>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-2 pt-1">
        <button
          onClick={() => handleSend('Why was Redis replaced with Memcached?')}
          className="text-xs px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-full border border-indigo-200/60 dark:border-indigo-800/60 transition-all flex items-center gap-1.5"
        >
          <Database className="w-3.5 h-3.5" /> Why was Redis replaced with Memcached?
        </button>
        <button
          onClick={() => handleSend('Who authored the JWT authentication service?')}
          className="text-xs px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 rounded-full border border-emerald-200/60 dark:border-emerald-800/60 transition-all flex items-center gap-1.5"
        >
          <Shield className="w-3.5 h-3.5" /> Who authored JWT auth service?
        </button>
        <button
          onClick={() => handleSend('Show architectural decisions for database migration')}
          className="text-xs px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 rounded-full border border-amber-200/60 dark:border-amber-800/60 transition-all flex items-center gap-1.5"
        >
          <GitCommit className="w-3.5 h-3.5" /> Show DB migration decisions
        </button>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
            )}
            <div
              className={`max-w-2xl p-4 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700/80 rounded-tl-none shadow-sm'
              }`}
            >
              <div className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</div>

              {/* Citations Card */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/60 space-y-2">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                    Source Evidence & Citations
                  </span>
                  <div className="space-y-1.5">
                    {msg.citations.map((c) => (
                      <div
                        key={c.id}
                        className="p-2.5 bg-gray-50 dark:bg-gray-900/60 rounded-lg border border-gray-200/70 dark:border-gray-700/50 text-xs"
                      >
                        <div className="flex items-center justify-between font-medium text-gray-800 dark:text-gray-200">
                          <span className="flex items-center gap-1.5">
                            {c.source === 'GitHub' ? (
                              <GitCommit className="w-3.5 h-3.5 text-indigo-500" />
                            ) : (
                              <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                            )}
                            {c.title}
                          </span>
                          <span className="text-[10px] text-gray-400">By {c.author}</span>
                        </div>
                        <p className="mt-1 text-gray-600 dark:text-gray-400 italic text-[11px]">"{c.snippet}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Knowledge Nodes */}
              {msg.relatedNodes && msg.relatedNodes.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] text-gray-400 font-medium">Connected Nodes:</span>
                  {msg.relatedNodes.map((n) => (
                    <span
                      key={n.id}
                      className="text-[10px] px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 rounded border border-indigo-200/60 dark:border-indigo-800/60"
                    >
                      {n.label}: {n.name}
                    </span>
                  ))}
                </div>
              )}

              <span
                className={`text-[10px] block mt-2 text-right ${
                  msg.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'
                }`}
              >
                {msg.timestamp}
              </span>
            </div>
            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-gray-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                <User className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 animate-pulse">
              <Bot className="w-5 h-5" />
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none border border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-spin" /> Retrieving context from Knowledge Graph & ChromaDB...
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask a question about legacy code decisions, past PRs, or architecture..."
          className="w-full pl-4 pr-12 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white shadow-sm"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !query.trim()}
          className="absolute right-2 top-2 p-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default Chat;
