export interface ProjectDetailsData {
  id: string;
  name: string;
  status: 'ACTIVE' | 'MAINTENANCE' | 'ARCHIVED';
  repository: string;
  owner: string;
  lastUpdated: string;
  aiSummary: string;
  architectureDescription: string;
  repositoriesList: string[];
  contributors: {
    id: string;
    name: string;
    role: string;
    contributions: number;
    avatarColor: string;
    initials: string;
  }[];
  documents: {
    id: string;
    name: string;
    type: string;
    nodesCount: number;
    lastUpdated: string;
  }[];
  commits: {
    hash: string;
    author: string;
    message: string;
    date: string;
  }[];
  slackDiscussions: {
    id: string;
    channel: string;
    participants: string[];
    summary: string;
    timestamp: string;
  }[];
  issues: {
    id: string;
    title: string;
    status: 'Open' | 'Closed';
    assignee: string;
    priority: 'High' | 'Medium' | 'Low';
  }[];
  architectureDecisions: {
    id: string;
    title: string;
    status: 'Approved' | 'Proposed' | 'Deprecated';
    date: string;
    summary: string;
  }[];
  knowledgeHealth: {
    documentationCoverage: number;
    contributorRedundancy: number;
    indexingSuccessRate: number;
  };
  knowledgeRisks: {
    id: string;
    type: 'risk' | 'warning' | 'info';
    message: string;
  }[];
  timeline: {
    date: string;
    event: string;
    description: string;
  }[];
  relatedProjects: string[];
  relatedPeople: string[];
}

export const mockProjectDetails: Record<string, ProjectDetailsData> = {
  'neural-sync-v4': {
    id: 'neural-sync-v4',
    name: 'Neural-Sync-v4',
    status: 'ACTIVE',
    repository: 'github.com/omni/neural-sync',
    owner: 'John Doe',
    lastUpdated: '2 hours ago',
    aiSummary: 'Neural-Sync-v4 is a high-latency memory synchronization protocol designed for decentralized database nodes. It manages local memory pools and replicates transactional history across geographical boundaries using gRPC endpoints. The protocol is highly optimized for networks with packet loss up to 15%.',
    architectureDescription: 'The core architecture is built around three layers: 1) The transport layer (gRPC + HTTP/2 protocol), 2) The consensus engine (a lightweight Raft fork adapted for high latency), and 3) The memory mapping system (memory-mapped filesystem indexing). All nodes run inside isolated Kubernetes containers managed by a custom operator.',
    repositoriesList: [
      'github.com/omni/neural-sync-core',
      'github.com/omni/neural-sync-operator',
      'github.com/omni/neural-sync-client-go'
    ],
    contributors: [
      { id: '1', name: 'John Doe', role: 'Principal Architect', contributions: 342, avatarColor: 'bg-gray-200 text-gray-700', initials: 'JD' },
      { id: '2', name: 'Alex Smith', role: 'Senior Backend Engineer', contributions: 120, avatarColor: 'bg-[#0066fe] text-white', initials: 'AS' },
      { id: '3', name: 'Marcus Aurelius', role: 'DevOps Lead', contributions: 89, avatarColor: 'bg-green-100 text-green-700', initials: 'MA' }
    ],
    documents: [
      { id: 'doc-1', name: 'neural_sync_protocol_spec.pdf', type: 'PDF', nodesCount: 14, lastUpdated: '3 days ago' },
      { id: 'doc-2', name: 'operator_deployment_guide.md', type: 'MD', nodesCount: 5, lastUpdated: '1 week ago' },
      { id: 'doc-3', name: 'benchmarking_report_v4.xlsx', type: 'XLSX', nodesCount: 3, lastUpdated: '2 weeks ago' }
    ],
    commits: [
      { hash: 'a4f910e', author: 'John Doe', message: 'feat: implement Raft heartbeat jitter to prevent node lockups', date: '2 hours ago' },
      { hash: 'e921da8', author: 'Alex Smith', message: 'fix: align transport headers with gRPC retry specifications', date: '1 day ago' },
      { hash: 'c90aa21', author: 'Marcus Aurelius', message: 'ci: optimize container compilation caching in GitHub Actions', date: '3 days ago' }
    ],
    slackDiscussions: [
      { id: 'sl-1', channel: '#dev-sync-protocol', participants: ['John Doe', 'Alex Smith'], summary: 'Discussed heart-beat duration adjustments. Agreed to change default from 100ms to 250ms on WAN deployments.', timestamp: '4 hours ago' },
      { id: 'sl-2', channel: '#infra-alerts', participants: ['Marcus Aurelius', 'John Doe'], summary: 'Investigated Docker container memory limits on staging nodes. Resolved by updating the operator resource requests.', timestamp: '1 day ago' }
    ],
    issues: [
      { id: 'ISS-102', title: 'Edge node reconnection loop under heavy network jitter', status: 'Open', assignee: 'Alex Smith', priority: 'High' },
      { id: 'ISS-89', title: 'Write latency benchmarks for SQLite in-memory mode', status: 'Closed', assignee: 'John Doe', priority: 'Medium' }
    ],
    architectureDecisions: [
      { id: 'ADR-12', title: 'Use gRPC instead of raw websockets for Node Replication', status: 'Approved', date: 'Oct 12, 2025', summary: 'websockets lacked structured payload definitions and built-in load balancing. gRPC gives HTTP/2 multiplexing out of the box.' },
      { id: 'ADR-14', title: 'Adopt in-memory SQLite for local transaction buffering', status: 'Proposed', date: 'Dec 05, 2025', summary: 'Proposes replacing raw memory arrays with SQL backend to support transactional rollbacks during node drops.' }
    ],
    knowledgeHealth: {
      documentationCoverage: 92,
      contributorRedundancy: 85,
      indexingSuccessRate: 98
    },
    knowledgeRisks: [
      { id: 'r-1', type: 'warning', message: 'High dependency on John Doe for Raft consensus engine modifications.' },
      { id: 'r-2', type: 'info', message: 'Sync benchmarks have not been updated since the last major protobuf schema change.' }
    ],
    timeline: [
      { date: 'Oct 2025', event: 'Project Initialized', description: 'Consensus engine specifications finalized and ADR-12 approved.' },
      { date: 'Dec 2025', event: 'First Release v4.0.0', description: 'Stable gRPC node-to-node replication deployed to staging.' },
      { date: 'Jan 2026', event: 'Kubernetes Operator Integration', description: 'Deployment automated on internal cloud infrastructure.' }
    ],
    relatedProjects: ['Omni-Auth-Gate', 'Edge-Compute-Stack'],
    relatedPeople: ['John Doe', 'Sarah Jenkins']
  },
  'omni-auth-gate': {
    id: 'omni-auth-gate',
    name: 'Omni-Auth-Gate',
    status: 'ACTIVE',
    repository: 'github.com/omni/auth-gateway',
    owner: 'John Doe',
    lastUpdated: '5 hours ago',
    aiSummary: 'Omni-Auth-Gate is a Cloudflare Edge-based proxy translating authentication queries, enforcing OAuth2 scopes, and caching secure session scopes at node boundaries. It minimizes transit roundtrips by verifying JWTs directly on the CDN edge.',
    architectureDescription: 'Implements Cloudflare Workers scripting and uses Cloudflare KV database for secure routing configs. Connects backend authorization servers via encrypted WebSockets pipelines.',
    repositoriesList: ['github.com/omni/auth-gateway', 'github.com/omni/edge-auth-workers'],
    contributors: [
      { id: '1', name: 'John Doe', role: 'Principal Architect', contributions: 189, avatarColor: 'bg-gray-200 text-gray-700', initials: 'JD' }
    ],
    documents: [
      { id: 'doc-4', name: 'auth_architecture_v2.pdf', type: 'PDF', nodesCount: 12, lastUpdated: '10 minutes ago' }
    ],
    commits: [
      { hash: 'b1280fc', author: 'John Doe', message: 'fix: clean headers on redirect triggers', date: '5 hours ago' }
    ],
    slackDiscussions: [
      { id: 'sl-3', channel: '#dev-auth', participants: ['John Doe', 'Sarah Jenkins'], summary: 'Aligned token decryption keys validation schemas.', timestamp: '3 hours ago' }
    ],
    issues: [
      { id: 'ISS-201', title: 'TTL token cache leakage on Cloudflare KV nodes', status: 'Open', assignee: 'John Doe', priority: 'High' }
    ],
    architectureDecisions: [
      { id: 'ADR-09', title: 'Adopt Cloudflare KV for Session token storage', status: 'Approved', date: 'Nov 12, 2025', summary: 'Enables < 15ms lookup speeds across world regions.' }
    ],
    knowledgeHealth: {
      documentationCoverage: 81,
      contributorRedundancy: 20, // High bottleneck risk!
      indexingSuccessRate: 95
    },
    knowledgeRisks: [
      { id: 'r-3', type: 'risk', message: 'Single contributor risk: John Doe is the only active owner with complete code knowledge.' }
    ],
    timeline: [
      { date: 'Nov 2025', event: 'Initial Specs', description: 'Approved ADR-09 for KV session storage.' }
    ],
    relatedProjects: ['Neural-Sync-v4'],
    relatedPeople: ['John Doe', 'Sarah Jenkins']
  }
};
