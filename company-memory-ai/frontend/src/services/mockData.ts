import { GraphNode, GraphLink, NodeDetailsData, LiveEvent } from '../types';

export const mockNodes: GraphNode[] = [
  // Center main repo/service
  { id: 'auth-service-core', label: 'Auth Service Core', type: 'repo', x: 400, y: 300 },
  
  // Projects
  { id: 'billing-system', label: 'Billing System', type: 'project', x: 250, y: 200 },
  { id: 'infra-migration', label: 'Infra Migration 2024', type: 'project', x: 550, y: 180 },
  { id: 'customer-portal', label: 'Customer Portal', type: 'project', x: 220, y: 400 },

  // Repos
  { id: 'auth-gateway', label: 'Auth Gateway', type: 'repo', x: 500, y: 420 },
  { id: 'payments-service', label: 'Payments Service', type: 'repo', x: 380, y: 150 },

  // People
  { id: 'john-doe', label: 'John Doe', type: 'person', x: 180, y: 150 },
  { id: 'sarah-smith', label: 'Sarah Smith', type: 'person', x: 620, y: 260 },
  { id: 'michael-kahn', label: 'Michael Kahn', type: 'person', x: 520, y: 90 },

  // Docs
  { id: 'api-spec', label: 'API Gateway Specs', type: 'doc', x: 420, y: 480 },
  { id: 'oauth-doc', label: 'OAuth Standards Guide', type: 'doc', x: 580, y: 380 },
  { id: 'billing-architecture', label: 'Billing Architecture', type: 'doc', x: 300, y: 100 },

  // Decisions
  { id: 'postgres-migration', label: 'ADR-09: Postgres DB', type: 'decision', x: 320, y: 450 },
  { id: 'truck-factor-mitigation', label: 'ADR-12: Team Restructure', type: 'decision', x: 620, y: 450 }
];

export const mockLinks: GraphLink[] = [
  { source: 'auth-service-core', target: 'billing-system', style: 'solid' },
  { source: 'auth-service-core', target: 'auth-gateway', style: 'solid' },
  { source: 'auth-service-core', target: 'payments-service', style: 'solid' },
  { source: 'auth-service-core', target: 'infra-migration', style: 'solid' },
  { source: 'auth-service-core', target: 'john-doe', style: 'dashed' },
  { source: 'auth-service-core', target: 'sarah-smith', style: 'dashed' },
  { source: 'auth-service-core', target: 'api-spec', style: 'solid' },
  { source: 'auth-service-core', target: 'oauth-doc', style: 'solid' },

  { source: 'billing-system', target: 'john-doe', style: 'solid' },
  { source: 'billing-system', target: 'billing-architecture', style: 'solid' },
  { source: 'billing-system', target: 'postgres-migration', style: 'dashed' },
  
  { source: 'infra-migration', target: 'sarah-smith', style: 'solid' },
  { source: 'infra-migration', target: 'michael-kahn', style: 'solid' },
  { source: 'infra-migration', target: 'truck-factor-mitigation', style: 'dashed' },

  { source: 'payments-service', target: 'billing-system', style: 'solid' },
  { source: 'payments-service', target: 'michael-kahn', style: 'dashed' },

  { source: 'auth-gateway', target: 'customer-portal', style: 'dashed' },
  { source: 'auth-gateway', target: 'api-spec', style: 'solid' }
];

export const mockNodeDetails: Record<string, NodeDetailsData> = {
  'auth-service-core': {
    id: 'auth-service-core',
    title: 'Auth Service Core',
    type: 'repo',
    description: 'Critical bridge between **Billing** and **Auth Gateway**.',
    projectsCount: 12,
    documentsCount: 43,
    contributors: [
      { id: 'jd', name: 'John Doe', initials: 'JD', avatarColor: 'bg-blue-600' },
      { id: 'ss', name: 'Sarah Smith', initials: 'SS', avatarColor: 'bg-orange-600' },
      { id: 'mk', name: 'Michael Kahn', initials: 'MK', avatarColor: 'bg-zinc-500' }
    ],
    risk: 'HIGH',
    reasoning: 'TRUCK_FACTOR_LOW',
    summary: 'This project is a single point of failure for the 2024-Q3 infrastructure migration due to concentrated expertise in a single developer.',
    questions: [
      'Explain this project',
      'Who owns this service?'
    ],
    actions: [
      'Open Entity Workspace'
    ]
  },
  'billing-system': {
    id: 'billing-system',
    title: 'Billing System',
    type: 'project',
    description: 'Handles unified subscriptions, invoicing flow, and **Stripe** gateway hook verification.',
    projectsCount: 4,
    documentsCount: 18,
    contributors: [
      { id: 'jd', name: 'John Doe', initials: 'JD', avatarColor: 'bg-blue-600' },
      { id: 'mk', name: 'Michael Kahn', initials: 'MK', avatarColor: 'bg-zinc-500' }
    ],
    risk: 'MEDIUM',
    reasoning: 'LEGACY_API_DEPENDENCY',
    summary: 'Relies on standard webhooks lacking retry-idempotency keys, presenting risk for double-payment charges on connection drops.',
    questions: [
      'Show Stripe webhook code',
      'What happens on billing failures?'
    ],
    actions: [
      'Open Billing Workspace'
    ]
  },
  'auth-gateway': {
    id: 'auth-gateway',
    title: 'Auth Gateway',
    type: 'repo',
    description: 'Public-facing reverse proxy translating JWT and session assertions from **Cloudflare Workers**.',
    projectsCount: 3,
    documentsCount: 14,
    contributors: [
      { id: 'ss', name: 'Sarah Smith', initials: 'SS', avatarColor: 'bg-orange-600' },
      { id: 'jd', name: 'John Doe', initials: 'JD', avatarColor: 'bg-blue-600' }
    ],
    risk: 'LOW',
    reasoning: 'HIGH_TEST_COVERAGE',
    summary: 'Maintained automatically with 98% code coverage. Edge deployment makes this highly available and low risk.',
    questions: [
      'View Edge Worker logic',
      'How are JWTs verified?'
    ],
    actions: [
      'Open Gateway Workspace'
    ]
  },
  'john-doe': {
    id: 'john-doe',
    title: 'John Doe',
    type: 'person',
    description: 'Principal Backend Engineer specialized in **Identity Access Management** and distributed database systems.',
    projectsCount: 8,
    documentsCount: 32,
    contributors: [],
    risk: 'HIGH',
    reasoning: 'HIGH_BUS_FACTOR_OWNER',
    summary: 'Sole owner of core token-rotation systems. Represents a direct knowledge bottleneck on 4 critical active repositories.',
    questions: [
      'Contact John via Slack',
      'View John\'s assigned tasks'
    ],
    actions: [
      'View User Directory Profile'
    ]
  },
  'sarah-smith': {
    id: 'sarah-smith',
    title: 'Sarah Smith',
    type: 'person',
    description: 'Senior Frontend & Edge Systems Architect. Lead on **Edge Workers Migration**.',
    projectsCount: 6,
    documentsCount: 15,
    contributors: [],
    risk: 'LOW',
    reasoning: 'COLLABORATIVE_LEAD',
    summary: 'Ensured all Edge Worker setups are fully documented. Actively distributes tasks across 3 junior frontend engineers.',
    questions: [
      'Contact Sarah via Slack',
      'View edge workers schedule'
    ],
    actions: [
      'View User Directory Profile'
    ]
  },
  'postgres-migration': {
    id: 'postgres-migration',
    title: 'ADR-09: Postgres Migration',
    type: 'decision',
    description: 'Approved decision to transition from **DynamoDB** to **AWS RDS Postgres** for relational transaction integrity.',
    projectsCount: 2,
    documentsCount: 5,
    contributors: [
      { id: 'jd', name: 'John Doe', initials: 'JD', avatarColor: 'bg-blue-600' },
      { id: 'mk', name: 'Michael Kahn', initials: 'MK', avatarColor: 'bg-zinc-500' }
    ],
    risk: 'MEDIUM',
    reasoning: 'DATA_MIGRATION_WINDOW',
    summary: 'Requires a 4-hour maintenance window during off-peak hours. Fallback replication systems are untested.',
    questions: [
      'View ADR Document',
      'Show rollback procedures'
    ],
    actions: [
      'View Confluence ADR-09'
    ]
  }
};

export const mockLiveEvents: LiveEvent[] = [
  { id: '1', time: '14:22', message: 'v2.4.1 deployed by @jdoe', user: '@jdoe' },
  { id: '2', time: '12:05', message: 'ADR-09 approved: Postgres DB migration schedule', user: '@system' },
  { id: '3', time: '11:40', message: 'PR #1289 (edge-auth-patch) merged by @ssmith', user: '@ssmith' },
  { id: '4', time: '09:15', message: 'High risk alert: single developer bottleneck detected in Auth Core', user: '@alert' },
  { id: '5', time: '08:30', message: 'Slack sync: #dev-auth indexing completed successfully', user: '@indexer' }
];
