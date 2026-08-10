import React, { useState, useEffect } from 'react';
import {
  Bell,
  Check,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  Inbox
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { mockNotifications, NotificationItem } from '../mocks/mockNotifications';
import { api } from '../services/api';

export function Notifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'mention' | 'alert' | 'system'>('all');
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notifications');
      if (res && res.notifications) {
        const mapped: NotificationItem[] = res.notifications.map((notif: any) => {
          let type: NotificationItem['type'] = 'system';
          let category: NotificationItem['category'] = 'system';

          if (notif.type === 'warning') {
            type = 'alert';
            category = 'alert';
          } else if (notif.type === 'success') {
            type = 'success';
            category = 'system';
          } else if (notif.type === 'info') {
            type = 'mention';
            category = 'mention';
          }

          return {
            id: notif.id,
            title: notif.title,
            description: notif.message,
            timestamp: notif.created_at,
            read: notif.read,
            type,
            category
          };
        });
        setNotifications(mapped);
      }
    } catch (err) {
      console.warn("Failed to fetch notifications from backend, using default list:", err);
      setNotifications(mockNotifications);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDismiss = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    alert('All notifications marked as read.');
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'mention') return n.category === 'mention';
    if (activeTab === 'alert') return n.category === 'alert';
    if (activeTab === 'system') return n.category === 'system';
    return true;
  });

  const getNotifIcon = (type: NotificationItem['type']) => {
    const className = "h-4 w-4";
    switch (type) {
      case 'alert':
        return <AlertTriangle className={`${className} text-amber-500`} />;
      case 'success':
        return <CheckCircle2 className={`${className} text-green-500`} />;
      case 'mention':
        return <MessageSquare className={`${className} text-[#0066fe]`} />;
      case 'system':
        return <Sparkles className={`${className} text-purple-500`} />;
    }
  };

  const getNotifBg = (type: NotificationItem['type']) => {
    switch (type) {
      case 'alert':
        return 'bg-amber-50 border-amber-100';
      case 'success':
        return 'bg-green-50 border-green-100';
      case 'mention':
        return 'bg-[#edf5ff] border-[#dbeafe]';
      case 'system':
        return 'bg-purple-50 border-purple-100';
    }
  };

  const tabs: { id: typeof activeTab; label: string; count?: number }[] = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread', count: notifications.filter(n => !n.read).length },
    { id: 'mention', label: 'Mentions' },
    { id: 'alert', label: 'Knowledge Alerts' },
    { id: 'system', label: 'System' }
  ];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full pb-4 border-b border-[#e5e7eb]">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Inbox Alerts</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            Notifications
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Monitor index changes, contributor bottleneck risks, and documentation coverage alerts.
          </p>
        </div>

        {notifications.some(n => !n.read) && (
          <Button variant="secondary" icon={<Check className="h-4 w-4" />} onClick={handleMarkAllRead}>
            Mark All as Read
          </Button>
        )}
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-[#e5e7eb] -mb-px overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all duration-150 -mb-px outline-none flex items-center space-x-1.5 ${
              activeTab === tab.id
                ? 'border-[#0066fe] text-[#0066fe]'
                : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
            }`}
          >
            <span>{tab.label}</span>
            {!!tab.count && (
              <span className={`px-1.5 py-0.5 text-[9px] font-black rounded-full leading-none ${
                activeTab === tab.id ? 'bg-[#0066fe] text-white' : 'bg-gray-150 text-gray-500'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="max-w-3xl space-y-3">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className={`bg-white border rounded-xl p-4 flex items-start justify-between shadow-sm transition-all duration-200 select-none ${
                notif.read ? 'border-gray-150 opacity-75' : 'border-[#edf5ff] bg-blue-50/5 ring-1 ring-blue-500/5'
              }`}
            >
              <div className="flex items-start space-x-3.5 min-w-0">
                {/* Visual Icon Badge */}
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center border shrink-0 ${getNotifBg(notif.type)}`}>
                  {getNotifIcon(notif.type)}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className={`text-xs font-bold leading-tight ${notif.read ? 'text-gray-700' : 'text-gray-900 font-extrabold'}`}>
                      {notif.title}
                    </h3>
                    {!notif.read && (
                      <span className="h-1.5 w-1.5 bg-[#0066fe] rounded-full shrink-0" />
                    )}
                  </div>
                  <p className="text-[12px] text-gray-500 leading-normal mb-1.5">
                    {notif.description}
                  </p>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">
                    {notif.timestamp}
                  </span>
                </div>
              </div>

              {/* Actions row */}
              <div className="flex items-center space-x-1.5 ml-4 shrink-0">
                {!notif.read && (
                  <button
                    onClick={() => handleMarkAsRead(notif.id)}
                    className="p-1 hover:bg-gray-50 rounded text-gray-400 hover:text-gray-700 transition-colors"
                    title="Mark as read"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  onClick={() => handleDismiss(notif.id)}
                  className="p-1 hover:bg-gray-50 rounded text-gray-400 hover:text-red-500 transition-colors"
                  title="Dismiss notification"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-gray-200 rounded-2xl bg-white select-none">
            <div className="h-12 w-12 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mb-3.5">
              <Inbox className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">
              All caught up!
            </h3>
            <p className="text-xs text-gray-500 max-w-[220px] leading-relaxed">
              No notifications to show here under this category.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Notifications;
