import React from 'react';
import { Download, Plus } from 'lucide-react';
import { mockPeople, mockWorkforceInsights } from './services/mockPeople';
import { usePeopleFilters } from './hooks/usePeopleFilters';
import PeopleSearchBar from './components/PeopleSearchBar';
import PeopleFilters from './components/PeopleFilters';
import PeopleStats from './components/PeopleStats';
import PersonCard from './components/PersonCard';
import PeopleEmptyState from './components/PeopleEmptyState';
import WorkforceInsights from './components/WorkforceInsights';
import { Person } from './types/person';

export function PeoplePage() {
  const {
    filters,
    setFilterValue,
    clearFilters,
    filteredPeople,
    uniqueTeams,
    uniqueRoles,
    uniqueExpertise,
    uniqueTechnologies,
    isFiltered
  } = usePeopleFilters(mockPeople);

  const handleAskAI = (person: Person) => {
    alert(`Opening AI Assistant focused on contributor context: ${person.name}`);
  };

  const handleViewProfile = (person: Person) => {
    alert(`Opening Contributor Profile Workspace for ${person.name}...`);
  };

  const handleMitigate = (bottleneckId: string) => {
    alert('Launching Knowledge Mitigation flow for Auth-Module-V2...\nEstablishing backup contributors.');
  };

  const handleScheduleSync = () => {
    alert('Scheduling pair-programming synchronization session...\nSending invitations to Sarah Jenkins and Marcus Aurelius.');
  };

  const handleImportDirectory = () => {
    alert('Opening Enterprise Directory Sync Portal...\nConnect Okta, Google Workspace, or Azure AD.');
  };

  const handleInviteMember = () => {
    alert('Opening Invite Portal...\nSend email invitations to new team members.');
  };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full">
        <div className="space-y-1.5 max-w-xl">
          {/* Tagline */}
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Enterprise Directory</span>
          </div>
          {/* Main Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            People
          </h1>
          {/* Subtitle */}
          <p className="text-xs text-gray-500 leading-relaxed">
            Explore contributors, expertise, ownership, and organizational knowledge mapped across the OmniMemory fabric.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={handleImportDirectory}
            className="flex items-center justify-center px-4 py-2 border border-[#e5e7eb] hover:bg-gray-50/50 rounded-lg text-xs font-semibold text-gray-700 bg-white shadow-sm transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0066fe]/50"
          >
            <Download className="h-3.5 w-3.5 mr-2 text-gray-500" />
            Import Directory
          </button>
          <button
            onClick={handleInviteMember}
            className="flex items-center justify-center px-4 py-2 bg-[#0066fe] hover:bg-[#0265d2] text-white rounded-lg text-xs font-semibold shadow-sm hover:shadow transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0066fe]/50"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Invite Member
          </button>
        </div>
      </div>

      {/* 2. Stats Summary Row */}
      <PeopleStats
        totalCount={1284}
        activeCount={428}
        ownersCount={84}
        atRiskPercentage="12%"
      />

      {/* 3. Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left Column: People Cards, Search, and Filters */}
        <div className="lg:col-span-9 flex flex-col space-y-5">
          
          {/* Search and Filters Container */}
          <div className="flex flex-col gap-4 w-full bg-[#f3f4f6]/30 border border-[#e5e7eb]/80 p-4 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.005)]">
            <PeopleSearchBar
              value={filters.search}
              onChange={(val) => setFilterValue('search', val)}
            />
            <PeopleFilters
              filters={filters}
              onChange={setFilterValue}
              onClear={clearFilters}
              isFiltered={isFiltered}
              uniqueTeams={uniqueTeams}
              uniqueRoles={uniqueRoles}
              uniqueExpertise={uniqueExpertise}
              uniqueTechnologies={uniqueTechnologies}
            />
          </div>

          {/* Cards Grid List */}
          {filteredPeople.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPeople.map((person) => (
                <PersonCard
                  key={person.id}
                  person={person}
                  onAskAI={handleAskAI}
                  onViewProfile={handleViewProfile}
                />
              ))}
            </div>
          ) : (
            <PeopleEmptyState onClearFilters={clearFilters} />
          )}

        </div>

        {/* Right Column: Workforce Insights Panel */}
        <div className="lg:col-span-3">
          <WorkforceInsights
            insightsData={mockWorkforceInsights}
            onMitigate={handleMitigate}
            onScheduleSync={handleScheduleSync}
          />
        </div>

      </div>

    </div>
  );
}

export default PeoplePage;
