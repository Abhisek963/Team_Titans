export interface Collaborator {
  id: string;
  name: string;
  initials: string;
  avatarColor?: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  team: string;
  avatarUrl?: string;
  initials: string;
  avatarColor?: string; // Tailwind bg color class, e.g., 'bg-red-100 text-red-700'
  badgeText?: 'KNOWLEDGE OWNER' | 'TOP CONTRIBUTOR' | string;
  badgeColor?: 'blue' | 'orange' | string;
  status: 'ACTIVE' | 'BUSY' | 'INACTIVE';
  statusLabel: string;
  statusSubLabel?: string; // e.g., "DEEP WORK"
  primaryExpertise: string;
  aiSummary: string;
  technologies: string[];
  knowledgeScore: number; // e.g., 94 for "94%"
  projectsOwnedCount: number;
  documentationLevel: 'High' | 'Medium' | 'Low' | string;
  riskLevel: 'High' | 'Medium' | 'Low' | string;
  lastActive: string;
  collaborators: Collaborator[];
  sharedProjectsCount: number;
}

export interface Bottleneck {
  id: string;
  title: string;
  owner: string;
  busFactor: number;
  mitigateUrl?: string;
}

export interface CriticalContributor {
  id: string;
  name: string;
  initials: string;
  avatarColor?: string;
  tag: string;
  score: number; // percentage for progress line
}

export interface RecentlyInactiveExpert {
  id: string;
  name: string;
  role: string;
  inactiveDays: number;
}

export interface AIRecommendation {
  id: string;
  title: string;
  text: string;
  actionText: string;
}

export interface WorkforceInsightsData {
  bottlenecks: Bottleneck[];
  criticalContributors: CriticalContributor[];
  recentlyInactiveExperts: RecentlyInactiveExpert[];
  recommendations: AIRecommendation[];
  expertiseDistribution: { area: string; percentage: number }[];
  suggestedDocsTasks: { id: string; task: string; repository: string }[];
  knowledgeRiskAlerts: { id: string; message: string; severity: 'high' | 'medium' | 'low' }[];
}
