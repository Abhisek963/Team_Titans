import { useState, useEffect } from 'react';
import { Project } from '../types/project';
import { mockProjects } from '../services/mockProjects';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export type ProjectsLoadState = 'loading' | 'live' | 'fallback' | 'error';

export interface UseProjectsResult {
  projects: Project[];
  loadState: ProjectsLoadState;
  errorMessage: string | null;
  reload: () => void;
}

/**
 * Fetches projects from the backend /projects endpoint.
 * Falls back to the static mock dataset when the backend is unreachable.
 * The `loadState` value allows the UI to show an honest data-source indicator.
 */
export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadState, setLoadState] = useState<ProjectsLoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const reload = () => setTick((t) => t + 1);

  useEffect(() => {
    let cancelled = false;
    setLoadState('loading');
    setErrorMessage(null);

    const token = localStorage.getItem('access_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    fetch(`${API_BASE}/projects`, { headers })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const apiProjects: Project[] = (data.projects || []).map((p: any) => ({
          id: p.id,
          name: p.name,
          description: p.description || '',
          owner: p.owner || 'Unknown',
          status: p.status || 'ACTIVE',
          repository: (p.repositories || [])[0] || '',
          technologyTags: p.technologyTags || [],
          knowledgeHealth: p.knowledgeHealth ?? 0,
          lastUpdated: p.lastUpdated || 'Unknown',
          contributors: (p.contributors || []).map((c: any) => ({
            id: c.id || String(Math.random()),
            name: c.name || '',
            initials: c.initials || c.name?.split(' ').map((n: string) => n[0]).join('') || '?',
            avatarColor: 'bg-blue-50 text-[#0066fe]',
          })),
        }));
        setProjects(apiProjects);
        setLoadState('live');
      })
      .catch((err) => {
        if (cancelled) return;
        console.warn('[useProjects] Backend unreachable, using mock data:', err.message);
        setProjects(mockProjects);
        setLoadState('fallback');
        setErrorMessage('Backend unavailable — showing demo data.');
      });

    return () => { cancelled = true; };
  }, [tick]);

  return { projects, loadState, reload, errorMessage };
}
