export interface TimelineMilestone {
  time: string;
  title: string;
  description: string;
  type?: 'completed' | 'warning' | 'pending';
}

export const mockTimeline: TimelineMilestone[] = [
  { time: 'Oct 12', title: 'Auth Migration Start', description: 'Session persistence refactoring kick-off across all staging environments.', type: 'completed' },
  { time: 'Oct 28', title: 'Internal Beta Launch', description: 'Selected enterprise billing teams onboarded with jwt-cookie sessions.', type: 'completed' },
  { time: 'Nov 05', title: 'API Rate Limit Anomalies', description: 'Nov 5th deployment introduced 429 errors under peak loads.', type: 'warning' },
  { time: 'Nov 20', title: 'Target Complete Production', description: 'Deprecate edge-proxy redirects and transition all core IAM namespaces.', type: 'pending' }
];
