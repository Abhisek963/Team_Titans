export interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  lastSync?: string;
  itemsIndexed?: number;
  health?: 'Healthy' | 'Delayed' | 'Failed' | 'Degraded';
}

export const mockIntegrations: Integration[] = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Index source code repositories, commit histories, PRs, and branch names.',
    connected: true,
    lastSync: '12 minutes ago',
    itemsIndexed: 12482,
    health: 'Healthy'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Synchronize public channel conversations, threads, and user mentions.',
    connected: true,
    lastSync: '34 minutes ago',
    itemsIndexed: 89432,
    health: 'Delayed'
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    description: 'Process PDFs, spreadsheets, slides, and shared team folder documents.',
    connected: true,
    lastSync: '2 hours ago',
    itemsIndexed: 1403,
    health: 'Degraded'
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Ingest corporate wikis, team workspaces, databases, and roadmaps.',
    connected: false
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Index software issues, project epics, task descriptions, and team comments.',
    connected: true,
    lastSync: '5 minutes ago',
    itemsIndexed: 5491,
    health: 'Healthy'
  },
  {
    id: 'confluence',
    name: 'Confluence',
    description: 'Sync technical document libraries, workspace pages, and architecture specs.',
    connected: false
  },
  {
    id: 'email',
    name: 'Email (G Suite/Outlook)',
    description: 'Analyze company newsletters, technical announcements, and support logs.',
    connected: true,
    lastSync: '1 day ago',
    itemsIndexed: 15432,
    health: 'Healthy'
  }
];

export const mockSourceHealthInsights = [
  { title: 'GitHub integration', description: 'GitHub codebase is fully indexed. 42 repositories active.', status: 'healthy' },
  { title: 'Slack synchronization', description: 'Slack sync is delayed by 22 minutes due to rate-limiting.', status: 'delayed' },
  { title: 'Document processing', description: '12 documents failed processing in Google Drive due to unsupported formats.', status: 'warning' },
  { title: 'Documentation coverage', description: '3 repositories (Auth-Gateway, Edge-Runtime, Billing) have low documentation coverage (< 50%).', status: 'risk' }
];
