import { Project } from '../types/project';

export const mockProjects: Project[] = [
  {
    id: 'neural-sync-v4',
    name: 'Neural-Sync-v4',
    status: 'ACTIVE',
    repository: 'github.com/omni/neural-sync',
    owner: 'John Doe',
    description: 'High-latency memory synchronization protocol for decentralized nodes.',
    technologyTags: ['Rust', 'gRPC', 'Kubernetes'],
    knowledgeHealth: 92,
    lastUpdated: '2 hours ago',
    contributors: [
      { id: '1', name: 'John Doe', initials: 'JD', avatarColor: 'bg-gray-200 text-gray-700' },
      { id: '2', name: 'Alex Smith', initials: 'AS', avatarColor: 'bg-[#0066fe] text-white' }
    ]
  },
  {
    id: 'data-lake-refactor',
    name: 'Data-Lake-Refactor',
    status: 'MAINTENANCE',
    repository: 'gitlab.corp/infra/data-lake',
    owner: 'Infrastructure Team',
    description: 'Legacy data lake migration to Snowflake. Focusing on historical queries and schema mapping.',
    technologyTags: ['Python', 'Snowflake'],
    knowledgeHealth: 44,
    lastUpdated: '1 day ago',
    contributors: []
  },
  {
    id: 'edge-compute-stack',
    name: 'Edge-Compute-Stack',
    status: 'ARCHIVED',
    repository: 'github.com/omni/edge-runtime',
    owner: 'Edge Devs',
    description: 'Legacy edge runtime environment. Superseded by V5 Cloud Native stack.',
    technologyTags: ['C++', 'WASM'],
    knowledgeHealth: 100,
    lastUpdated: '3 months ago',
    contributors: []
  },
  {
    id: 'omni-auth-gate',
    name: 'Omni-Auth-Gate',
    status: 'ACTIVE',
    repository: 'github.com/omni/auth-gateway',
    owner: 'John Doe',
    description: 'Cloudflare edge gateway translating API authentication requests and authorization rules.',
    technologyTags: ['TypeScript', 'Cloudflare', 'Rust'],
    knowledgeHealth: 81,
    lastUpdated: '5 hours ago',
    contributors: [
      { id: '1', name: 'John Doe', initials: 'JD', avatarColor: 'bg-gray-200 text-gray-700' }
    ]
  },
  {
    id: 'billing-webhook',
    name: 'Billing-Webhook',
    status: 'ACTIVE',
    repository: 'github.com/omni/billing-webhook',
    owner: 'Alex Smith',
    description: 'Stripe webhook subscriptions billing pipeline and database ledger reconciliation.',
    technologyTags: ['Go', 'Postgres'],
    knowledgeHealth: 75,
    lastUpdated: '3 days ago',
    contributors: [
      { id: '2', name: 'Alex Smith', initials: 'AS', avatarColor: 'bg-[#0066fe] text-white' }
    ]
  },
  {
    id: 'enterprise-search-v2',
    name: 'Enterprise-Search-v2',
    status: 'MAINTENANCE',
    repository: 'github.com/omni/enterprise-search',
    owner: 'Infrastructure Team',
    description: 'Elasticsearch cluster configurations, data recovery plans, and relevance tuners.',
    technologyTags: ['Java', 'Elasticsearch', 'Kubernetes'],
    knowledgeHealth: 62,
    lastUpdated: '1 week ago',
    contributors: []
  }
];
