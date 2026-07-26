export interface ProjectData {
  id: string;
  name: string;
  description: string;
  coverage: string;
  indexedRepos: number;
  status: string;
}

export const mockProjects: ProjectData[] = [
  { id: 'auth-svc', name: 'Auth Service Core', description: 'IAM and token management core system.', coverage: '98%', indexedRepos: 1, status: 'Active' },
  { id: 'billing-svc', name: 'Billing Engine', description: 'Stripe webhook subscriptions processing portal.', coverage: '88%', indexedRepos: 2, status: 'Active' },
  { id: 'gateway-proxy', name: 'Auth Gateway Proxy', description: 'Cloudflare edge gateway translation server.', coverage: '95%', indexedRepos: 1, status: 'Active' }
];
