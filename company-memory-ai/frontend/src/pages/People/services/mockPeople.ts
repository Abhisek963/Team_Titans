import { Person, WorkforceInsightsData } from '../types/person';

export const mockPeople: Person[] = [
  {
    id: 'sarah-jenkins',
    name: 'Sarah Jenkins',
    role: 'Senior Core Engineer',
    team: 'Infrastructure',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    initials: 'SJ',
    avatarColor: 'bg-emerald-100 text-emerald-700',
    badgeText: 'KNOWLEDGE OWNER',
    badgeColor: 'blue',
    status: 'ACTIVE',
    statusLabel: 'ACTIVE',
    statusSubLabel: 'DEEP WORK',
    primaryExpertise: 'Distributed Systems',
    aiSummary: 'Expert in distributed systems and Rust. Primary maintainer of Neural-Sync-v4 and core storage...',
    technologies: ['Rust', 'gRPC', 'Kubernetes'],
    knowledgeScore: 94,
    projectsOwnedCount: 12,
    documentationLevel: 'High',
    riskLevel: 'Low',
    lastActive: '2 hours ago',
    collaborators: [
      { id: 'marcus-aurelius', name: 'Marcus Aurelius', initials: 'MA', avatarColor: 'bg-orange-100 text-orange-700' },
      { id: 'david-kumar', name: 'David Kumar', initials: 'DK', avatarColor: 'bg-blue-100 text-blue-700' }
    ],
    sharedProjectsCount: 8
  },
  {
    id: 'marcus-aurelius',
    name: 'Marcus Aurelius',
    role: 'Cloud Architect',
    team: 'Platform',
    initials: 'MA',
    avatarColor: 'bg-orange-100 text-orange-700',
    badgeText: 'TOP CONTRIBUTOR',
    badgeColor: 'orange',
    status: 'BUSY',
    statusLabel: 'BUSY',
    primaryExpertise: 'Cloud Architecture',
    aiSummary: 'Legacy systems specialist. Sole individual with deep context on Auth-Module-V2 and deprecated...',
    technologies: ['Node.js', 'Auth0', 'PostgreSQL'],
    knowledgeScore: 78,
    projectsOwnedCount: 4,
    documentationLevel: 'Medium',
    riskLevel: 'High',
    lastActive: '5 minutes ago',
    collaborators: [
      { id: 'sarah-jenkins', name: 'Sarah Jenkins', initials: 'SJ', avatarColor: 'bg-emerald-100 text-emerald-700' },
      { id: 'david-kumar', name: 'David Kumar', initials: 'DK', avatarColor: 'bg-blue-100 text-blue-700' }
    ],
    sharedProjectsCount: 5
  },
  {
    id: 'david-kumar',
    name: 'David Kumar',
    role: 'DevOps Engineer',
    team: 'Operations',
    initials: 'DK',
    avatarColor: 'bg-blue-100 text-blue-700',
    status: 'ACTIVE',
    statusLabel: 'ACTIVE',
    primaryExpertise: 'CI/CD & Kubernetes',
    aiSummary: 'Orchestrates deployment automation and Dockerization configurations for microservices.',
    technologies: ['Go', 'Postgres', 'Kubernetes'],
    knowledgeScore: 85,
    projectsOwnedCount: 3,
    documentationLevel: 'High',
    riskLevel: 'Low',
    lastActive: '10 minutes ago',
    collaborators: [
      { id: 'sarah-jenkins', name: 'Sarah Jenkins', initials: 'SJ', avatarColor: 'bg-emerald-100 text-emerald-700' },
      { id: 'marcus-aurelius', name: 'Marcus Aurelius', initials: 'MA', avatarColor: 'bg-orange-100 text-orange-700' }
    ],
    sharedProjectsCount: 6
  },
  {
    id: 'michael-kahn',
    name: 'Michael Kahn',
    role: 'Staff Frontend Architect',
    team: 'Platform',
    initials: 'MK',
    avatarColor: 'bg-slate-100 text-slate-700',
    status: 'INACTIVE',
    statusLabel: 'INACTIVE',
    primaryExpertise: 'Frontend Performance',
    aiSummary: 'Deep knowledge of Webpack/Vite bundlers, Chrome DevTools integrations, and canvas drawing systems.',
    technologies: ['TypeScript', 'React', 'Next.js'],
    knowledgeScore: 62,
    projectsOwnedCount: 1,
    documentationLevel: 'Medium',
    riskLevel: 'Medium',
    lastActive: '12 days ago',
    collaborators: [
      { id: 'sarah-jenkins', name: 'Sarah Jenkins', initials: 'SJ', avatarColor: 'bg-emerald-100 text-emerald-700' },
      { id: 'marcus-aurelius', name: 'Marcus Aurelius', initials: 'MA', avatarColor: 'bg-orange-100 text-orange-700' }
    ],
    sharedProjectsCount: 2
  },
  {
    id: 'elena-rodriguez',
    name: 'Elena Rodriguez',
    role: 'Security Engineer',
    team: 'Infrastructure',
    initials: 'ER',
    avatarColor: 'bg-violet-100 text-violet-700',
    status: 'ACTIVE',
    statusLabel: 'ACTIVE',
    primaryExpertise: 'Edge Security',
    aiSummary: 'Spearheads zero-trust proxy setups and API credentials validation layers. Expert in Cloudflare Workers security rules.',
    technologies: ['TypeScript', 'Cloudflare', 'Rust'],
    knowledgeScore: 89,
    projectsOwnedCount: 5,
    documentationLevel: 'High',
    riskLevel: 'Low',
    lastActive: '4 hours ago',
    collaborators: [
      { id: 'sarah-jenkins', name: 'Sarah Jenkins', initials: 'SJ', avatarColor: 'bg-emerald-100 text-emerald-700' },
      { id: 'david-kumar', name: 'David Kumar', initials: 'DK', avatarColor: 'bg-blue-100 text-blue-700' }
    ],
    sharedProjectsCount: 4
  }
];

export const mockWorkforceInsights: WorkforceInsightsData = {
  bottlenecks: [
    {
      id: 'b1',
      title: 'Auth-Module-V2',
      owner: 'Marcus A.',
      busFactor: 1,
      mitigateUrl: '#mitigate'
    }
  ],
  criticalContributors: [
    { id: 'sarah-jenkins', name: 'Sarah Jenkins', initials: 'SJ', avatarColor: 'bg-emerald-100 text-emerald-700', tag: 'CORE', score: 94 },
    { id: 'david-kumar', name: 'David Kumar', initials: 'DK', avatarColor: 'bg-blue-100 text-blue-700', tag: 'OPS', score: 85 }
  ],
  recentlyInactiveExperts: [
    { id: 'michael-kahn', name: 'Michael Kahn', role: 'Staff Frontend Architect', inactiveDays: 12 }
  ],
  recommendations: [
    {
      id: 'r1',
      title: 'AI RECOMMENDATIONS',
      text: 'Sarah J. is the sole owner of Auth-Module-V2. Suggest a pair-programming session with the platform team to distribute context.',
      actionText: 'Schedule Sync'
    }
  ],
  expertiseDistribution: [
    { area: 'Distributed Systems', percentage: 45 },
    { area: 'Cloud Architecture', percentage: 30 },
    { area: 'CI/CD & Deployments', percentage: 15 },
    { area: 'Frontend & UI', percentage: 10 }
  ],
  suggestedDocsTasks: [
    { id: 't1', task: 'Document Auth-Module-V2 endpoints', repository: 'github.com/omni/auth-gateway' },
    { id: 't2', task: 'Detail edge gateway token validation', repository: 'github.com/omni/auth-gateway' }
  ],
  knowledgeRiskAlerts: [
    { id: 'a1', message: 'Bus factor of 1 detected on Auth-Module-V2', severity: 'high' },
    { id: 'a2', message: 'Only 1 active contributor for cloud gateway security', severity: 'medium' }
  ]
};
