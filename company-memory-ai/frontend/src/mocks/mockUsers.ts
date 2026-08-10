export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  status: 'Active' | 'Pending' | 'Deactivated';
  lastActive: string;
  knowledgeAccess: 'Full Access' | 'Restricted' | 'Read Only';
}

export const mockUsers: TeamMember[] = [
  {
    id: 'user-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@omnimemory.ai',
    role: 'Principal Security Architect',
    team: 'Core Security & IAM',
    status: 'Active',
    lastActive: 'Just Now',
    knowledgeAccess: 'Full Access'
  },
  {
    id: 'user-2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@omnimemory.ai',
    role: 'Senior Backend Engineer',
    team: 'Core Engineering',
    status: 'Active',
    lastActive: '5 minutes ago',
    knowledgeAccess: 'Full Access'
  },
  {
    id: 'user-3',
    name: 'Marcus Aurelius',
    email: 'marcus.a@omnimemory.ai',
    role: 'DevOps Lead',
    team: 'Infrastructure',
    status: 'Active',
    lastActive: '12 minutes ago',
    knowledgeAccess: 'Full Access'
  },
  {
    id: 'user-4',
    name: 'Emily Watson',
    email: 'emily.w@omnimemory.ai',
    role: 'Technical Writer',
    team: 'Documentation',
    status: 'Active',
    lastActive: '2 hours ago',
    knowledgeAccess: 'Full Access'
  },
  {
    id: 'user-5',
    name: 'David Chen',
    email: 'david.c@omnimemory.ai',
    role: 'Frontend Engineer Contractor',
    team: 'UI / UX',
    status: 'Pending',
    lastActive: 'Never',
    knowledgeAccess: 'Read Only'
  },
  {
    id: 'user-6',
    name: 'Jessica Miller',
    email: 'jessica.m@omnimemory.ai',
    role: 'Product Manager',
    team: 'Product Management',
    status: 'Active',
    lastActive: '1 day ago',
    knowledgeAccess: 'Restricted'
  },
  {
    id: 'user-7',
    name: 'Thomas Anderson',
    email: 'neo@omnimemory.ai',
    role: 'Security Engineer (Former)',
    team: 'External security',
    status: 'Deactivated',
    lastActive: '3 months ago',
    knowledgeAccess: 'Read Only'
  }
];
