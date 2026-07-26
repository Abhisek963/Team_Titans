export interface SearchResultItem {
  id: string;
  title: string;
  type: string;
  score: number;
  repo: string;
  author: string;
  date: string;
  excerpt?: string;
  code?: string;
  language?: string;
  tags?: string[];
  actionLabel?: string;
  secondaryActionLabel?: string;
}

export const mockSearchResults: SearchResultItem[] = [
  {
    id: 'adr-042',
    title: 'ADR-042: JWT Session Management',
    type: 'ADR',
    score: 98,
    repo: 'infra-core',
    author: 'Auth Team',
    date: 'Jan 14, 2024',
    excerpt: 'Transition stripe cookie sessions to stateless JWT tokens... specifically addresses the security concerns around auth flow token revocation.',
    tags: ['OIDC', 'SECURITY', 'REDIS'],
    actionLabel: 'Open Document',
    secondaryActionLabel: 'Ask AI'
  },
  {
    id: 'oauth-provider',
    title: 'oauth_provider.ts',
    type: 'GitHub',
    score: 82,
    repo: 'services/auth',
    author: '@sarah_dev',
    date: '2h ago',
    code: `async function validateAuthFlow(token: string) {
  const claims = await decodeJWT(token);
  if (claims.exp < Date.now()) return EXPIRED;
  return claims;
}`,
    language: 'typescript',
    tags: ['OIDC', 'SECURITY', 'REDIS'],
    actionLabel: 'Open Code',
    secondaryActionLabel: 'Explain'
  },
  {
    id: 'slack-auth-fail',
    title: 'Slack Sync: #dev-auth-migration',
    type: 'Slack',
    score: 76,
    repo: 'slack/dev-auth-migration',
    author: '@jdoe',
    date: 'Today, 09:14 AM',
    excerpt: 'We are currently seeing auth flow errors in staging. Redirect URIs seem mismatched between gateway configs.',
    tags: ['STAGING', 'URL_MISMATCH'],
    actionLabel: 'Open Channel',
    secondaryActionLabel: 'Summarize Thread'
  }
];

export const mockSuggestedQueries = [
  "Who implemented OAuth?",
  "Explain payment architecture.",
  "Show deployment pipeline.",
  "Last security audit for vector DB."
];

export const mockAIBrief = {
  confidence: 0.96,
  summary: "Your query matches ADR-042 regarding OIDC implementation. Most recent discussions in #eng-oncall suggest a redirect URI mismatch in staging.",
  sources: [
    { label: "github/auth-svc", url: "#" },
    { label: "slack/eng-oncall", url: "#" },
    { label: "confluence/sso-guide", url: "#" }
  ],
  people: [
    { name: "John Doe", initials: "JD", avatarColor: "bg-blue-600" },
    { name: "Sarah Smith", initials: "SS", avatarColor: "bg-orange-600" }
  ],
  followUp: [
    "Who owns the Identity Matrix repo?",
    "Show last 3 security PRs"
  ]
};
