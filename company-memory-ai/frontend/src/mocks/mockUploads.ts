export interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadTime: string;
  status: 'Uploading' | 'Processing' | 'Indexed' | 'Failed';
  progress?: number;
  nodesCount: number;
  summary?: string;
  extractedEntities?: string[];
  relatedProjects?: string[];
  relatedPeople?: string[];
}

export const mockUploads: UploadedDocument[] = [
  {
    id: 'doc-1',
    name: 'auth_architecture_v2.pdf',
    type: 'PDF',
    size: '2.4 MB',
    uploadedBy: 'John Doe',
    uploadTime: '10 minutes ago',
    status: 'Indexed',
    nodesCount: 14,
    summary: 'Detailed overview of the authentication v2 migration flow. Outlines token refreshes, session handling on Edge nodes, and migrations from local storage to secure HTTP-only cookies.',
    extractedEntities: ['JWT Token', 'HTTP-only Cookie', 'Redis session cache', 'Cloudflare Workers'],
    relatedProjects: ['Neural-Sync-v4', 'Omni-Auth-Gate'],
    relatedPeople: ['John Doe', 'Sarah Jenkins']
  },
  {
    id: 'doc-2',
    name: 'stripe_ledger_reconciliation.docx',
    type: 'DOCX',
    size: '1.2 MB',
    uploadedBy: 'Alex Smith',
    uploadTime: '1 hour ago',
    status: 'Indexed',
    nodesCount: 8,
    summary: 'Outlines the automated Stripe webhook subscription accounting steps. Details reconciliation routines, database locks during checkout webhooks, and manual override steps.',
    extractedEntities: ['Stripe Webhook', 'Ledger db', 'PostgreSQL transaction locks'],
    relatedProjects: ['Billing-Webhook'],
    relatedPeople: ['Alex Smith', 'Marcus Aurelius']
  },
  {
    id: 'doc-3',
    name: 'onboarding_guide_v5.md',
    type: 'MD',
    size: '34 KB',
    uploadedBy: 'Marcus Aurelius',
    uploadTime: '2 hours ago',
    status: 'Processing',
    progress: 68,
    nodesCount: 0,
    summary: 'Standard operating manual for new engineering contributors. Includes setup scripts for dev environment and container configs.',
    extractedEntities: ['Docker Compose', 'Local env scripts', 'Kubernetes contexts'],
    relatedProjects: ['Edge-Compute-Stack', 'Neural-Sync-v4'],
    relatedPeople: ['Marcus Aurelius']
  },
  {
    id: 'doc-4',
    name: 'quarterly_relevance_test_runs.csv',
    type: 'CSV',
    size: '15.8 MB',
    uploadedBy: 'Infrastructure Team',
    uploadTime: '5 hours ago',
    status: 'Failed',
    nodesCount: 0,
    summary: 'Failed parsing: Raw test run database dump contains corrupt characters on line 12480.',
    extractedEntities: [],
    relatedProjects: ['Enterprise-Search-v2'],
    relatedPeople: ['Sarah Jenkins']
  },
  {
    id: 'doc-5',
    name: 'deployment_playbook_cloudflare.txt',
    type: 'TXT',
    size: '12 KB',
    uploadedBy: 'John Doe',
    uploadTime: '1 day ago',
    status: 'Indexed',
    nodesCount: 5,
    summary: 'Defines runtime deployments via Wrangler cli, DNS configuration policies, and environment variable bindings.',
    extractedEntities: ['Wrangler CLI', 'DNS records', 'Environment variables'],
    relatedProjects: ['Omni-Auth-Gate'],
    relatedPeople: ['John Doe']
  }
];
