import { useState, useMemo } from 'react';
import { Person } from '../types/person';

export interface PeopleFilterState {
  search: string;
  team: string;
  role: string;
  expertise: string;
  risk: string;
  repository: string;
  status: string;
}

const initialFilters: PeopleFilterState = {
  search: '',
  team: 'ALL',
  role: 'ALL',
  expertise: 'ALL',
  risk: 'ALL',
  repository: 'ALL',
  status: 'ALL',
};

export function usePeopleFilters(people: Person[]) {
  const [filters, setFilters] = useState<PeopleFilterState>(initialFilters);

  const setFilterValue = <K extends keyof PeopleFilterState>(key: K, value: PeopleFilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const isFiltered = useMemo(() => {
    return (
      filters.search !== '' ||
      filters.team !== 'ALL' ||
      filters.role !== 'ALL' ||
      filters.expertise !== 'ALL' ||
      filters.risk !== 'ALL' ||
      filters.repository !== 'ALL' ||
      filters.status !== 'ALL'
    );
  }, [filters]);

  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      // 1. Search filter: search name, role, team, primaryExpertise, technologies, aiSummary
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesName = person.name.toLowerCase().includes(query);
        const matchesRole = person.role.toLowerCase().includes(query);
        const matchesTeam = person.team.toLowerCase().includes(query);
        const matchesExpertise = person.primaryExpertise.toLowerCase().includes(query);
        const matchesSummary = person.aiSummary.toLowerCase().includes(query);
        const matchesTech = person.technologies.some((tech) =>
          tech.toLowerCase().includes(query)
        );

        if (
          !matchesName &&
          !matchesRole &&
          !matchesTeam &&
          !matchesExpertise &&
          !matchesSummary &&
          !matchesTech
        ) {
          return false;
        }
      }

      // 2. Team filter
      if (filters.team !== 'ALL' && person.team !== filters.team) {
        return false;
      }

      // 3. Role filter
      if (filters.role !== 'ALL' && person.role !== filters.role) {
        return false;
      }

      // 4. Expertise filter
      if (filters.expertise !== 'ALL' && person.primaryExpertise !== filters.expertise) {
        return false;
      }

      // 5. Risk filter
      if (filters.risk !== 'ALL' && person.riskLevel.toUpperCase() !== filters.risk.toUpperCase()) {
        return false;
      }

      // 6. Repository/Technology tag helper filter
      if (filters.repository !== 'ALL' && !person.technologies.includes(filters.repository)) {
        return false;
      }

      // 7. Status filter
      if (filters.status !== 'ALL' && person.status.toUpperCase() !== filters.status.toUpperCase()) {
        return false;
      }

      return true;
    });
  }, [people, filters]);

  // Extract unique values for dropdown options
  const uniqueTeams = useMemo(() => {
    const teams = new Set<string>();
    people.forEach((p) => {
      if (p.team) teams.add(p.team);
    });
    return Array.from(teams);
  }, [people]);

  const uniqueRoles = useMemo(() => {
    const roles = new Set<string>();
    people.forEach((p) => {
      if (p.role) roles.add(p.role);
    });
    return Array.from(roles);
  }, [people]);

  const uniqueExpertise = useMemo(() => {
    const expertiseList = new Set<string>();
    people.forEach((p) => {
      if (p.primaryExpertise) expertiseList.add(p.primaryExpertise);
    });
    return Array.from(expertiseList);
  }, [people]);

  const uniqueTechnologies = useMemo(() => {
    const techs = new Set<string>();
    people.forEach((p) => {
      p.technologies.forEach((t) => techs.add(t));
    });
    return Array.from(techs);
  }, [people]);

  return {
    filters,
    setFilterValue,
    clearFilters,
    filteredPeople,
    uniqueTeams,
    uniqueRoles,
    uniqueExpertise,
    uniqueTechnologies,
    isFiltered,
  };
}

export default usePeopleFilters;
