export interface Contributor {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
}

export type ProjectStatus = 'ACTIVE' | 'MAINTENANCE' | 'ARCHIVED';

export interface Project {
  id: string;
  name: string;
  repository: string;
  owner: string;
  description: string;
  technologyTags: string[];
  knowledgeHealth: number;
  lastUpdated: string;
  status: ProjectStatus;
  contributors: Contributor[];
}
