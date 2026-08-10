export interface ActivityEvent {
  id: string;
  type: 'github' | 'slack' | 'document' | 'project' | 'people' | 'ai';
  title: string;
  description: string;
  source: string;
  person: string;
  timestamp: string;
}

export const mockActivity: ActivityEvent[] = [
  {
    id: 'act-1',
    type: 'github',
    title: 'GitHub repository indexed',
    description: 'Successfully indexed neural-sync-core repository. Ingested 18 new commits and mapped 3 files.',
    source: 'GitHub integration',
    person: 'Marcus Aurelius',
    timestamp: '10 minutes ago'
  },
  {
    id: 'act-2',
    type: 'slack',
    title: 'Slack conversation connected',
    description: 'Indexed channel #dev-sync-protocol. Parsed 142 message threads on Raft consensus configurations.',
    source: 'Slack integration',
    person: 'Sarah Jenkins',
    timestamp: '42 minutes ago'
  },
  {
    id: 'act-3',
    type: 'document',
    title: 'Document uploaded',
    description: 'Uploaded auth_architecture_v2.pdf. Extracted 12 nodes and linked to 2 active projects.',
    source: 'Manual Upload',
    person: 'Alex Rivera',
    timestamp: '2 hours ago'
  },
  {
    id: 'act-4',
    type: 'ai',
    title: 'Architecture decision recovered',
    description: 'AI model automatically detected ADR-12 (Edge session replication strategy) in older documentation blocks.',
    source: 'AI Engine',
    person: 'System',
    timestamp: '4 hours ago'
  },
  {
    id: 'act-5',
    type: 'people',
    title: 'New contributor detected',
    description: 'David Chen committed to edge-auth-workers for the first time. Mapped as frontend contributor.',
    source: 'GitHub sync',
    person: 'David Chen',
    timestamp: '5 hours ago'
  },
  {
    id: 'act-6',
    type: 'project',
    title: 'Project updated',
    description: 'Neural-Sync-v4 status updated from MAINTENANCE to ACTIVE and owner set to John Doe.',
    source: 'Workspace settings',
    person: 'Alex Rivera',
    timestamp: '1 day ago'
  },
  {
    id: 'act-7',
    type: 'ai',
    title: 'Knowledge gap detected',
    description: 'Knowledge Risk Warning: Payment Service has low document coverage. Flagged for /grill-me session.',
    source: 'AI Engine',
    person: 'System',
    timestamp: '1 day ago'
  },
  {
    id: 'act-8',
    type: 'ai',
    title: 'AI insight generated',
    description: 'Insight: Sarah Jenkins is the sole contributor for auth-core module. Proposed redundancy check.',
    source: 'AI Engine',
    person: 'System',
    timestamp: '2 days ago'
  },
  {
    id: 'act-9',
    type: 'github',
    title: 'Repository synchronized',
    description: 'Synchronized gitlab.corp/infra/data-lake. Codebase modifications matched to snowflake migration queries.',
    source: 'GitLab Sync',
    person: 'Marcus Aurelius',
    timestamp: '3 days ago'
  }
];
