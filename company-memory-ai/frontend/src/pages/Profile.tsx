import React from 'react';
import {
  Sparkles,
  Mail,
  Calendar,
  Briefcase,
  Shield,
  FileText,
  Github,
  GitCommit,
  MessageSquare,
  Network,
  Edit2,
  FolderClosed,
  TrendingUp
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import KnowledgeGraph from '../components/graph/KnowledgeGraph';
import { mockProfile } from '../mocks/mockProfile';
import { mockNodes, mockLinks } from '../mocks/mockGraph';

export function Profile() {
  const data = mockProfile;

  const handleAskAI = () => {
    alert(`Opening AI assistant focused on Alex Rivera's contributions and expertise profile.`);
  };

  const handleEditProfile = () => {
    alert('Opening Edit Profile workspace properties...');
  };

  const getContributionIcon = (type: string) => {
    const className = "h-3.5 w-3.5 text-gray-400";
    switch (type) {
      case 'commit':
        return <GitCommit className={className} />;
      case 'document':
        return <FileText className={className} />;
      case 'decision':
        return <Shield className={className} />;
      case 'discussion':
        return <MessageSquare className={className} />;
      default:
        return <ActivityIcon className={className} />;
    }
  };

  function ActivityIcon({ className }: { className: string }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className={className}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    );
  }

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Profile Header Block */}
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4.5 min-w-0">
          {/* Large Avatar */}
          <div className="h-16 w-16 rounded-2xl bg-[#0066fe] flex items-center justify-center text-white text-2xl font-black shadow-md shrink-0">
            {data.name.split(' ').map(n => n[0]).join('')}
          </div>

          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-extrabold text-gray-900 leading-none">
              {data.name}
            </h1>
            <p className="text-xs text-gray-500 font-semibold flex items-center gap-1.5 leading-none">
              <Briefcase className="h-3.5 w-3.5 text-gray-400" />
              {data.role} • <span className="text-gray-400 font-medium">{data.team}</span>
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-0.5">
              <span className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gray-300" />
                {data.email}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-gray-300" />
                Joined {data.joinedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center space-x-2 shrink-0">
          <Button variant="secondary" icon={<Edit2 className="h-3.5 w-3.5" />} onClick={handleEditProfile}>
            Edit Profile
          </Button>
          <Button icon={<Sparkles className="h-3.5 w-3.5" />} onClick={handleAskAI}>
            Ask AI About Me
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm text-center">
          <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Knowledge Score</div>
          <div className="text-2xl font-black text-[#0066fe] flex items-center justify-center">
            {data.knowledgeScore}%
            <TrendingUp className="h-4 w-4 ml-1 text-green-500" />
          </div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm text-center">
          <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Projects Mapped</div>
          <div className="text-2xl font-bold text-gray-900">{data.projectsCount}</div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm text-center">
          <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Repos Maintained</div>
          <div className="text-2xl font-bold text-gray-900">{data.reposCount}</div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm text-center">
          <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Docs Authored</div>
          <div className="text-2xl font-bold text-gray-900">{data.docsCount}</div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4.5 shadow-sm text-center col-span-2 md:col-span-1">
          <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-1">Contributions</div>
          <div className="text-2xl font-bold text-gray-900">{data.contributionsCount}</div>
        </div>
      </div>

      {/* Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left Column: AI summary, Expertise, Ownership */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI Contributor Briefing */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#0066fe] uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              <span>AI Contributor Briefing</span>
            </div>
            <p className="text-[13px] text-gray-600 italic leading-relaxed">
              "{data.aiSummary}"
            </p>
          </div>

          {/* Expertise Chips */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Expertise Map
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {data.expertise.map(chip => (
                <span
                  key={chip}
                  className="px-2.5 py-1 bg-gray-50 border border-gray-150 rounded-lg text-xs font-semibold text-gray-600"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Knowledge Ownership */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Knowledge Ownership & Maintenance
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs select-none">
              <div className="space-y-2 bg-gray-50/40 p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Projects & Codebases
                </span>
                <div className="space-y-1.5">
                  {data.ownership.projects.map(proj => (
                    <div key={proj} className="flex items-center space-x-2 text-gray-700 font-bold">
                      <FolderClosed className="h-4 w-4 text-gray-400 shrink-0" />
                      <span>{proj}</span>
                    </div>
                  ))}
                  {data.ownership.repositories.map(repo => (
                    <div key={repo} className="flex items-center space-x-2 text-gray-500 font-semibold text-[11px] truncate">
                      <Github className="h-4 w-4 text-gray-300 shrink-0" />
                      <span>{repo}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 bg-gray-50/40 p-3 rounded-lg border border-gray-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Authored Documentation
                </span>
                <div className="space-y-1.5">
                  {data.ownership.documents.map(doc => (
                    <div key={doc} className="flex items-center space-x-2 text-gray-700 font-bold">
                      <FileText className="h-4 w-4 text-gray-400 shrink-0" />
                      <span className="truncate">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Mini Graph & Timeline */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          
          {/* Mini Knowledge Graph */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <Network className="h-4.5 w-4.5 text-[#0066fe]" />
              <span>Personal Context Network</span>
            </div>

            <div className="h-[250px] bg-white border border-[#e5e7eb] rounded-xl p-4 shadow-sm">
              <KnowledgeGraph
                nodes={mockNodes.slice(0, 5)}
                links={mockLinks.slice(0, 4)}
                selectedNodeId=""
                onSelectNode={() => {}}
                activeFilters={{ project: true, person: true, repo: true, doc: true, decision: true }}
                onUpdateNodeCoordinates={() => {}}
              />
            </div>
          </div>

          {/* Recent Contributions timeline */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4 flex-1">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50 pb-2">
              Recent Contributions
            </h3>
            
            <div className="space-y-4.5 select-none text-xs">
              {data.recentContributions.map((contrib) => (
                <div key={contrib.id} className="flex items-start space-x-3">
                  <div className="h-6 w-6 bg-gray-50 border border-gray-100 rounded flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    {getContributionIcon(contrib.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <h4 className="font-bold text-gray-800 truncate">
                        {contrib.title}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-bold uppercase shrink-0">
                        {contrib.timestamp}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 font-semibold leading-normal">
                      {contrib.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;
