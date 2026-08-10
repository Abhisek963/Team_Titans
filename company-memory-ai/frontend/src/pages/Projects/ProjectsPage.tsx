import React from 'react';
import { Plus, Download, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useProjectFilters } from './hooks/useProjectFilters';
import { useProjects } from './hooks/useProjects';
import ProjectStats from './components/ProjectStats';
import ProjectSearchBar from './components/ProjectSearchBar';
import ProjectFilters from './components/ProjectFilters';
import ProjectCard from './components/ProjectCard';
import ProjectEmptyState from './components/ProjectEmptyState';
import AIInsightsPanel from './components/AIInsightsPanel';
import { Project } from './types/project';

export function ProjectsPage() {
  const { projects, loadState, reload } = useProjects();

  const {
    filters,
    setFilterValue,
    clearFilters,
    filteredProjects,
    uniqueTechs,
    uniqueOwners,
    isFiltered
  } = useProjectFilters(projects);

  const handleAskAI = (project: Project) => {
    alert(`Opening AI Assistant console focused on project context: ${project.name}`);
  };

  const handleImportRepository = () => {
    alert('Launch Import Repository Wizard...\nConnect GitHub, GitLab, or Bitbucket.');
  };

  const handleNewProject = () => {
    alert('Create New Project...\nInitialize space, define codebases, and assign initial owners.');
  };

  const handleStartInterview = () => {
    alert(
      'Triggering `/grill-me` Interactive Contributor Interview...\n\nSystem will align on Auth-Module-V2 documentation gaps with active contributors.'
    );
  };

  const handleAssignOwners = () => {
    alert('Opening Ownership Assignment Portal for archived projects...');
  };

  const activeCount = projects.filter(p => p.status === 'ACTIVE').length;
  const archivedCount = projects.filter(p => p.status === 'ARCHIVED').length;

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full">
        <div className="space-y-1.5 max-w-xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            Projects
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Explore active and archived projects across your organization. Monitor knowledge health, repository synchronization, and contributor impact.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={handleImportRepository}
            className="flex items-center justify-center px-4 py-2 border border-[#e5e7eb] hover:bg-gray-50/50 rounded-lg text-xs font-semibold text-gray-700 bg-white shadow-sm transition-all duration-150 cursor-pointer focus:outline-none"
          >
            <Download className="h-3.5 w-3.5 mr-2 text-gray-500" />
            Import Repository
          </button>
          <button
            onClick={handleNewProject}
            className="flex items-center justify-center px-4 py-2 bg-[#0066fe] hover:bg-[#0265d2] text-white rounded-lg text-xs font-semibold shadow-sm hover:shadow transition-all duration-150 cursor-pointer focus:outline-none"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            New Project
          </button>
        </div>
      </div>

      {/* Data source indicator — honest about live vs. fallback */}
      {loadState === 'fallback' && (
        <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700 font-semibold">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          <span>Backend unreachable — showing demo project data. Start the backend server to load live projects.</span>
          <button onClick={reload} className="ml-auto flex items-center gap-1 underline hover:no-underline">
            <RefreshCw className="h-3 w-3" /> Retry
          </button>
        </div>
      )}
      {loadState === 'live' && (
        <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-lg text-xs text-emerald-700 font-semibold">
          <Wifi className="h-3.5 w-3.5 shrink-0" />
          <span>Live — projects loaded from backend API.</span>
        </div>
      )}
      {loadState === 'loading' && (
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500 font-semibold">
          <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin" />
          <span>Loading projects…</span>
        </div>
      )}

      {/* 2. Stats Summary Row */}
      <ProjectStats
        activeCount={activeCount}
        archivedCount={archivedCount}
        reposCount={projects.length * 1}
        coverageValue={
          projects.length > 0
            ? Math.round(projects.reduce((s, p) => s + p.knowledgeHealth, 0) / projects.length)
            : 0
        }
      />

      {/* 3. Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left Column: Projects List, Search, and Filters */}
        <div className="lg:col-span-9 flex flex-col space-y-5">
          
          {/* Search and Filters Bar */}
          <div className="flex flex-col md:flex-row md:items-center gap-3 w-full bg-[#f3f4f6]/30 border border-[#e5e7eb]/80 p-3 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.005)]">
            <ProjectSearchBar
              value={filters.search}
              onChange={(val) => setFilterValue('search', val)}
            />
            <ProjectFilters
              filters={filters}
              onChange={setFilterValue}
              onClear={clearFilters}
              isFiltered={isFiltered}
              uniqueTechs={uniqueTechs}
              uniqueOwners={uniqueOwners}
            />
          </div>

          {/* Cards Grid List */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onAskAI={handleAskAI}
                />
              ))}
            </div>
          ) : (
            <ProjectEmptyState onClearFilters={clearFilters} />
          )}

        </div>

        {/* Right Column: AI Insights & Graph Previews */}
        <div className="lg:col-span-3">
          <AIInsightsPanel
            onStartInterview={handleStartInterview}
            onAssignOwners={handleAssignOwners}
          />
        </div>

      </div>

    </div>
  );
}

export default ProjectsPage;
