export interface ActivityItem {
  id: string;
  time: string;
  message: string;
  user: string;
}

export const mockActivity: ActivityItem[] = [
  { id: 'act-1', time: '14:22', message: 'v2.4.1 deployed by @jdoe', user: '@jdoe' },
  { id: 'act-2', time: '12:05', message: 'ADR-09 approved: Postgres DB migration schedule', user: '@system' },
  { id: 'act-3', time: '11:40', message: 'PR #1289 (edge-auth-patch) merged by @ssmith', user: '@ssmith' },
  { id: 'act-4', time: '09:15', message: 'High risk alert: single developer bottleneck detected in Auth Core', user: '@alert' },
  { id: 'act-5', time: '08:30', message: 'Slack sync: #dev-auth indexing completed successfully', user: '@indexer' }
];
