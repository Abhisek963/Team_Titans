import React, { useState, useEffect } from 'react';
import {
  Github,
  Slack,
  FileText,
  FolderClosed,
  Users,
  Sparkles,
  GitCommit,
  Radio,
  UserPlus,
  RefreshCw,
  Compass,
  Mail
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import { mockActivity, ActivityEvent } from '../mocks/mockActivity';
import { api } from '../services/api';

export function Activity() {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [filter, setFilter] = useState<'all' | 'github' | 'slack' | 'document' | 'project' | 'people' | 'ai'>('all');
  const [loading, setLoading] = useState(false);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const res = await api.get('/activity');
      if (res && res.activities) {
        const mapped: ActivityEvent[] = res.activities.map((act: any) => {
          const cat = act.category?.toLowerCase() || 'project';
          let type: ActivityEvent['type'] = 'project';
          if (cat === 'commit' || cat === 'github') type = 'github';
          else if (cat === 'discussion' || cat === 'slack') type = 'slack';
          else if (cat === 'upload' || cat === 'document') type = 'document';
          else if (cat === 'email') type = 'document';
          else if (cat === 'ai') type = 'ai';
          else if (cat === 'people') type = 'people';

          return {
            id: act.id,
            title: act.title,
            description: act.detail || act.description,
            timestamp: new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' today',
            type: type,
            source: act.source || 'System',
            person: act.user || 'System'
          };
        });
        setEvents(mapped);
      }
    } catch (err) {
      console.warn("Failed to fetch activity logs, using fallback data:", err);
      setEvents(mockActivity);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    return event.type === filter;
  });

  const getEventIcon = (type: ActivityEvent['type']) => {
    const className = "h-4.5 w-4.5";
    switch (type) {
      case 'github':
        return <Github className={className} />;
      case 'slack':
        return <Slack className={className} />;
      case 'document':
        return <FileText className={className} />;
      case 'project':
        return <FolderClosed className={className} />;
      case 'people':
        return <Users className={className} />;
      case 'ai':
        return <Sparkles className={className} />;
    }
  };

  const getIconColor = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'github':
        return 'bg-slate-900 text-white border-slate-950';
      case 'slack':
        return 'bg-pink-50 text-pink-600 border-pink-100';
      case 'document':
        return 'bg-[#edf5ff] text-[#0066fe] border-[#dbeafe]';
      case 'project':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'people':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'ai':
        return 'bg-purple-50 text-purple-600 border-purple-100';
    }
  };

  const filterTabs: { id: typeof filter; label: string }[] = [
    { id: 'all', label: 'All Activity' },
    { id: 'github', label: 'GitHub' },
    { id: 'slack', label: 'Slack' },
    { id: 'document', label: 'Documents' },
    { id: 'project', label: 'Projects' },
    { id: 'people', label: 'People' },
    { id: 'ai', label: 'AI Insights' }
  ];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Page Header */}
      <div className="pb-4 border-b border-[#e5e7eb] space-y-1.5 max-w-xl">
        <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
          <span className="h-0.5 w-5 bg-[#0066fe]" />
          <span>System Audits</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
          Activity
        </h1>
        <p className="text-xs text-gray-500 leading-relaxed">
          See what changed across your company's collective memory. Audited indexing, source connections and contributor bindings.
        </p>
      </div>

      {/* Tabs Filter Bar */}
      <div className="flex border-b border-[#e5e7eb] -mb-px overflow-x-auto">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all duration-150 outline-none ${
              filter === tab.id
                ? 'border-[#0066fe] text-[#0066fe]'
                : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline Section */}
      <div className="relative border-l border-gray-200 ml-4.5 pl-6 space-y-6 py-2 max-w-3xl">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div key={event.id} className="relative group">
              {/* Timeline Connector Dot */}
              <div className={`absolute -left-[38px] top-0.5 h-7 w-7 rounded-full flex items-center justify-center border shadow-sm shrink-0 transition-transform group-hover:scale-105 ${getIconColor(event.type)}`}>
                {getEventIcon(event.type)}
              </div>

              {/* Event card details */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm hover:shadow transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
                  <h3 className="text-sm font-bold text-gray-900">
                    {event.title}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-bold uppercase shrink-0">
                    {event.timestamp}
                  </span>
                </div>
                
                <p className="text-xs text-gray-500 leading-relaxed mb-3">
                  {event.description}
                </p>

                {/* Event Metadata row */}
                <div className="flex flex-wrap items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <Compass className="h-3.5 w-3.5 text-gray-300" />
                    <span>Source:</span>
                    <span className="text-gray-600 font-semibold">{event.source}</span>
                  </div>
                  
                  {event.person !== 'System' && (
                    <div className="flex items-center space-x-1">
                      <Users className="h-3.5 w-3.5 text-gray-300" />
                      <span>By:</span>
                      <span className="text-gray-600 font-semibold">{event.person}</span>
                    </div>
                  )}

                  <Badge variant={event.type === 'ai' ? 'blue' : 'grey'}>
                    {event.type}
                  </Badge>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 text-center text-gray-400 font-medium text-xs">
            No activity events recorded under this category.
          </div>
        )}
      </div>

    </div>
  );
}

export default Activity;
