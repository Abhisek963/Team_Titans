import { useState, useMemo } from 'react';
import { Project, ProjectStatus } from '../types/project';

export interface FilterState {
  search: string;
  status: string;
  owner: string;
  tech: string;
  health: string;
}

const initialFilters: FilterState = {
  search: '',
  status: 'ALL',
  owner: 'ALL',
  tech: 'ALL',
  health: 'ALL',
};

export function useProjectFilters(projects: Project[]) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const setFilterValue = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const isFiltered = useMemo(() => {
    return (
      filters.search !== '' ||
      filters.status !== 'ALL' ||
      filters.owner !== 'ALL' ||
      filters.tech !== 'ALL' ||
      filters.health !== 'ALL'
    );
  }, [filters]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // 1. Search filter (name, description, repo, owner, or tech tags)
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesName = project.name.toLowerCase().includes(query);
        const matchesDesc = project.description.toLowerCase().includes(query);
        const matchesRepo = project.repository.toLowerCase().includes(query);
        const matchesOwner = project.owner.toLowerCase().includes(query);
        const matchesTech = project.technologyTags.some((tag) =>
          tag.toLowerCase().includes(query)
        );

        if (!matchesName && !matchesDesc && !matchesRepo && !matchesOwner && !matchesTech) {
          return false;
        }
      }

      // 2. Status filter
      if (filters.status !== 'ALL' && project.status !== filters.status) {
        return false;
      }

      // 3. Owner filter
      if (filters.owner !== 'ALL') {
        if (filters.owner === 'JD' && !project.contributors.some((c) => c.initials === 'JD')) {
          return false;
        }
        if (filters.owner === 'AS' && !project.contributors.some((c) => c.initials === 'AS')) {
          return false;
        }
        if (
          filters.owner !== 'JD' &&
          filters.owner !== 'AS' &&
          project.owner !== filters.owner
        ) {
          return false;
        }
      }

      // 4. Technology filter
      if (filters.tech !== 'ALL' && !project.technologyTags.includes(filters.tech)) {
        return false;
      }

      // 5. Health filter (HIGH >= 80, MEDIUM 50-79, LOW < 50)
      if (filters.health !== 'ALL') {
        const health = project.knowledgeHealth;
        if (filters.health === 'HIGH' && health < 80) return false;
        if (filters.health === 'MEDIUM' && (health < 50 || health >= 80)) return false;
        if (filters.health === 'LOW' && health >= 50) return false;
      }

      return true;
    });
  }, [projects, filters]);

  // Extract unique lists for dropdown selectors
  const uniqueTechs = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => p.technologyTags.forEach((t) => techs.add(t)));
    return Array.from(techs);
  }, [projects]);

  const uniqueOwners = useMemo(() => {
    const owners = new Set<string>();
    projects.forEach((p) => {
      if (p.owner) owners.add(p.owner);
    });
    // Add initials options if they match contributors
    return Array.from(owners);
  }, [projects]);

  return {
    filters,
    setFilterValue,
    clearFilters,
    filteredProjects,
    uniqueTechs,
    uniqueOwners,
    isFiltered,
  };
}
export default useProjectFilters;
