export interface NotificationItem {
  id: string;
  type: 'mention' | 'alert' | 'success' | 'system';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  category: 'mention' | 'alert' | 'system';
}

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'alert',
    title: 'Documentation gap detected',
    description: 'Payment Service is missing architecture diagrams and has low test documentation coverage.',
    timestamp: '15 minutes ago',
    read: false,
    category: 'alert'
  },
  {
    id: 'notif-2',
    type: 'alert',
    title: 'Single point of failure bottleneck',
    description: 'Sarah Jenkins is flagged as the only active contributor with knowledge ownership of Auth-Module-V2.',
    timestamp: '2 hours ago',
    read: false,
    category: 'alert'
  },
  {
    id: 'notif-3',
    type: 'success',
    title: 'GitHub synchronization completed',
    description: 'Synchronized neural-sync repo. Mapped 32 new commits and 4 new contributors.',
    timestamp: '3 hours ago',
    read: true,
    category: 'system'
  },
  {
    id: 'notif-4',
    type: 'mention',
    title: 'Sarah Jenkins mentioned you in #dev-auth',
    description: '“@Admin, could you review the auth_architecture_v2.pdf to check if the session sync flow is correct?”',
    timestamp: '5 hours ago',
    read: false,
    category: 'mention'
  },
  {
    id: 'notif-5',
    type: 'system',
    title: 'New architecture decision connected',
    description: 'ADR-12 (Edge session replication strategy) was merged and connected to Neural-Sync-v4.',
    timestamp: '1 day ago',
    read: true,
    category: 'system'
  },
  {
    id: 'notif-6',
    type: 'alert',
    title: 'Indexing failures detected',
    description: '3 documents in Google Drive failed indexing due to decryption security settings.',
    timestamp: '2 days ago',
    read: true,
    category: 'alert'
  }
];
