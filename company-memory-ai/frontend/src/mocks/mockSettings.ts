export interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  created: string;
  lastUsed: string;
}

export interface SettingsData {
  general: {
    orgName: string;
    workspaceName: string;
    timezone: string;
  };
  aiConfig: {
    provider: string;
    model: string;
    responseStyle: 'concise' | 'detailed' | 'technical';
    citationPref: 'inline' | 'footnote' | 'none';
  };
  knowledge: {
    indexingFrequency: 'realtime' | 'hourly' | 'daily';
    defaultSources: string[];
    retentionDays: number;
  };
  notifications: {
    knowledgeAlerts: boolean;
    syncAlerts: boolean;
    securityAlerts: boolean;
  };
  apiKeys: ApiKeyItem[];
}

export const mockSettings: SettingsData = {
  general: {
    orgName: 'OmniMemory Inc.',
    workspaceName: 'omni-workspace',
    timezone: 'UTC -05:00 (EST)'
  },
  aiConfig: {
    provider: 'OpenAI',
    model: 'gpt-4o',
    responseStyle: 'technical',
    citationPref: 'inline'
  },
  knowledge: {
    indexingFrequency: 'realtime',
    defaultSources: ['GitHub', 'Slack', 'Jira'],
    retentionDays: 365
  },
  notifications: {
    knowledgeAlerts: true,
    syncAlerts: true,
    securityAlerts: true
  },
  apiKeys: [
    {
      id: 'key-1',
      name: 'CI/CD Jenkins Bot',
      prefix: 'omni_live_8f3a...',
      created: 'Oct 14, 2025',
      lastUsed: '12 minutes ago'
    },
    {
      id: 'key-2',
      name: 'Local Dev Testing',
      prefix: 'omni_test_90fa...',
      created: 'Nov 02, 2025',
      lastUsed: '3 days ago'
    }
  ]
};
