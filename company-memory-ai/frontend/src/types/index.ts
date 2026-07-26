export type NodeType = 'project' | 'person' | 'repo' | 'doc' | 'decision';

export interface GraphNode {
  id: string;
  label: string;
  type: NodeType;
  x: number;
  y: number;
  fx?: number | null;
  fy?: number | null;
  val?: number; // Size weight if needed
}

export interface GraphLink {
  source: string;
  target: string;
  style?: 'solid' | 'dashed';
}

export interface Contributor {
  id: string;
  name: string;
  initials: string;
  avatarColor: string; // Tailwind class like bg-blue-600, etc.
}

export interface NodeDetailsData {
  id: string;
  title: string;
  type: NodeType;
  description: string;
  projectsCount: number;
  documentsCount: number;
  contributors: Contributor[];
  risk: 'HIGH' | 'MEDIUM' | 'LOW';
  reasoning: string;
  summary: string;
  questions: string[];
  actions: string[];
}

export interface LiveEvent {
  id: string;
  time: string;
  message: string;
  user: string;
}
