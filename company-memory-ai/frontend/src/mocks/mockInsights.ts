export interface InsightData {
  title: string;
  tagText: string;
  tagType: 'risk' | 'gap';
  time: string;
  description: string;
}

export const mockInsights: InsightData[] = [
  {
    title: 'Single point of knowledge risk: "Legacy Billing"',
    tagText: 'Knowledge Risk',
    tagType: 'risk',
    time: '2h ago',
    description: 'Only @jdoe has committed to the core billing engine in the last 18 months. Recommend a pair-programming session to distribute expertise.'
  },
  {
    title: 'Repository missing technical documentation',
    tagText: 'Documentation Gap',
    tagType: 'gap',
    time: '5h ago',
    description: 'The `payment-service-proxy` has reached high complexity with 0 markdown docs found.'
  }
];
