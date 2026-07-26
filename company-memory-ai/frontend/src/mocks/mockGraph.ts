import { GraphNode, GraphLink } from '../types';

export const mockNodes: GraphNode[] = [
  { id: 'auth-service-core', label: 'Auth Service Core', type: 'repo', x: 400, y: 300 },
  { id: 'billing-system', label: 'Billing System', type: 'project', x: 250, y: 200 },
  { id: 'infra-migration', label: 'Infra Migration 2024', type: 'project', x: 550, y: 180 },
  { id: 'customer-portal', label: 'Customer Portal', type: 'project', x: 220, y: 400 },
  { id: 'auth-gateway', label: 'Auth Gateway', type: 'repo', x: 500, y: 420 },
  { id: 'payments-service', label: 'Payments Service', type: 'repo', x: 380, y: 150 },
  { id: 'john-doe', label: 'John Doe', type: 'person', x: 180, y: 150 },
  { id: 'sarah-smith', label: 'Sarah Smith', type: 'person', x: 620, y: 260 },
  { id: 'michael-kahn', label: 'Michael Kahn', type: 'person', x: 520, y: 90 },
  { id: 'api-spec', label: 'API Gateway Specs', type: 'doc', x: 420, y: 480 },
  { id: 'oauth-doc', label: 'OAuth Standards Guide', type: 'doc', x: 580, y: 380 },
  { id: 'billing-architecture', label: 'Billing Architecture', type: 'doc', x: 300, y: 100 },
  { id: 'postgres-migration', label: 'ADR-09: Postgres DB', type: 'decision', x: 320, y: 450 },
  { id: 'truck-factor-mitigation', label: 'ADR-12: Team Restructure', type: 'decision', x: 620, y: 450 }
];

export const mockLinks: GraphLink[] = [
  { source: 'auth-service-core', target: 'billing-system', style: 'solid' },
  { source: 'auth-service-core', target: 'auth-gateway', style: 'solid' },
  { source: 'auth-service-core', target: 'payments-service', style: 'solid' },
  { source: 'auth-service-core', target: 'infra-migration', style: 'solid' },
  { source: 'auth-service-core', target: 'john-doe', style: 'dashed' },
  { source: 'auth-service-core', target: 'sarah-smith', style: 'dashed' },
  { source: 'auth-service-core', target: 'api-spec', style: 'solid' },
  { source: 'auth-service-core', target: 'oauth-doc', style: 'solid' },
  { source: 'billing-system', target: 'john-doe', style: 'solid' },
  { source: 'billing-system', target: 'billing-architecture', style: 'solid' },
  { source: 'billing-system', target: 'postgres-migration', style: 'dashed' },
  { source: 'infra-migration', target: 'sarah-smith', style: 'solid' },
  { source: 'infra-migration', target: 'michael-kahn', style: 'solid' },
  { source: 'infra-migration', target: 'truck-factor-mitigation', style: 'dashed' },
  { source: 'payments-service', target: 'billing-system', style: 'solid' },
  { source: 'payments-service', target: 'michael-kahn', style: 'dashed' },
  { source: 'auth-gateway', target: 'customer-portal', style: 'dashed' },
  { source: 'auth-gateway', target: 'api-spec', style: 'solid' }
];
