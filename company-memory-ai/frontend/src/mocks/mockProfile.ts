export interface ProfileData {
  name: string;
  role: string;
  email: string;
  team: string;
  joinedDate: string;
  knowledgeScore: number;
  projectsCount: number;
  reposCount: number;
  docsCount: number;
  contributionsCount: number;
  expertise: string[];
  aiSummary: string;
  ownership: {
    projects: string[];
    repositories: string[];
    documents: string[];
  };
  recentContributions: {
    id: string;
    type: 'commit' | 'document' | 'decision' | 'discussion';
    title: string;
    description: string;
    timestamp: string;
  }[];
}

export const mockProfile: ProfileData = {
  name: 'Alex Rivera',
  role: 'Principal Security Architect',
  email: 'alex.rivera@omnimemory.ai',
  team: 'Core Security & IAM',
  joinedDate: 'October 12, 2024',
  knowledgeScore: 94,
  projectsCount: 8,
  reposCount: 14,
  docsCount: 42,
  contributionsCount: 894,
  expertise: ['Distributed Systems', 'OAuth2 & OIDC', 'Rust', 'Cloudflare Workers', 'Kubernetes Security', 'Cryptography'],
  aiSummary: 'This contributor has deep knowledge of OAuth2 protocols, distributed auth routing patterns on Cloudflare Workers, and multi-tenant isolation layers. They frequently resolve architectural ambiguities regarding cross-region session synchronization.',
  ownership: {
    projects: ['Neural-Sync-v4', 'Omni-Auth-Gate'],
    repositories: ['github.com/omni/auth-gateway', 'github.com/omni/neural-sync-v4-core'],
    documents: ['auth_architecture_v2.pdf', 'cookie_isolation_policies.md']
  },
  recentContributions: [
    {
      id: 'c-1',
      type: 'decision',
      title: 'Approved ADR-12: Session synchronization mechanics',
      description: 'Replaced Redis global locks with edge token claims on Cloudflare Workers.',
      timestamp: '2 hours ago'
    },
    {
      id: 'c-2',
      type: 'commit',
      title: 'fix(auth-gateway): Resolve token leakage vulnerability',
      description: 'Cleaned headers on redirect triggers inside routing callbacks.',
      timestamp: '5 hours ago'
    },
    {
      id: 'c-3',
      type: 'document',
      title: 'Created auth_architecture_v2.pdf',
      description: 'Uploaded and connected knowledge mapping to Neural-Sync-v4.',
      timestamp: '1 day ago'
    },
    {
      id: 'c-4',
      type: 'discussion',
      title: 'Resolved slack thread in #dev-auth',
      description: 'Coordinated token decryption patterns with Sarah Jenkins.',
      timestamp: '3 days ago'
    }
  ]
};
