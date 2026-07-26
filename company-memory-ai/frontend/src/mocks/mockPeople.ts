export interface PersonData {
  id: string;
  name: string;
  initials: string;
  role: string;
  avatarColor: string;
}

export const mockPeople: PersonData[] = [
  { id: 'jd', name: 'John Doe', initials: 'JD', role: 'Staff Security Engineer', avatarColor: 'bg-blue-600' },
  { id: 'ss', name: 'Sarah Smith', initials: 'SS', role: 'Lead Edge Systems Engineer', avatarColor: 'bg-orange-600' },
  { id: 'mk', name: 'Michael Kahn', initials: 'MK', role: 'Staff Frontend Architect', avatarColor: 'bg-zinc-500' }
];
