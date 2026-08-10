import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  Github,
  Network,
  ExternalLink,
  FileText,
  Users,
  CheckCircle2,
  AlertTriangle,
  GitCommit,
  MessageSquare,
  Calendar,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  History,
  Layers,
  Inbox,
  Compass
} from 'lucide-react';
import Tabs from '../../components/ui/Tabs';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import { mockProjectDetails, ProjectDetailsData } from '../../mocks/mockProjectDetails';

export function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Find project details by ID, default to neural-sync-v4 if not found for robust stubbing
  const project = mockProjectDetails[id || ''] || mockProjectDetails['neural-sync-v4'];

  if (!project) {
    return (
      <div className="p-6 text-center select-none text-gray-500">
        Project context not found.
      </div>
    );
  }

  const handleAskAI = () => {
    alert(`Opening AI assistant console focused on project context: ${project.name}`);
  };

  const handleViewGraph = () => {
    navigate('/graph');
    setTimeout(() => {
      const event = new CustomEvent('select-graph-node', { detail: { nodeId: project.id } });
      window.dispatchEvent(event);
    }, 150);
  };

  const handleOpenRepo = () => {
    window.open(`https://${project.repository}`, '_blank', 'noopener,noreferrer');
  };

  const getStatusBadge = (status: ProjectDetailsData['status']) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge variant="green">Active</Badge>;
      case 'MAINTENANCE':
        return <Badge variant="cyan">Maintenance</Badge>;
      case 'ARCHIVED':
        return <Badge variant="grey">Archived</Badge>;
    }
  };

  const getRiskIcon = (type: string) => {
    const className = "h-4 w-4 shrink-0 mt-0.5";
    switch (type) {
      case 'risk':
        return <AlertCircle className={`${className} text-red-500`} />;
      case 'warning':
        return <AlertTriangle className={`${className} text-amber-500`} />;
      case 'info':
        return <AlertCircle className={`${className} text-[#0066fe]`} />;
      default:
        return <HelpCircle className={className} />;
    }
  };

  const getRiskBg = (type: string) => {
    switch (type) {
      case 'risk':
        return 'bg-red-50 border-red-100 text-red-700';
      case 'warning':
        return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'info':
        return 'bg-[#edf5ff] border-[#dbeafe] text-[#0066fe]';
      default:
        return 'bg-gray-50 border-gray-150';
    }
  };

  const tabOptions = [
    { id: 'overview', label: 'Overview' },
    { id: 'codebase', label: 'Codebase & Decisions' },
    { id: 'comms', label: 'Slack & Issues' },
    { id: 'risks', label: 'Knowledge Health' }
  ];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Back to Projects */}
      <Link to="/projects" className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-gray-400 hover:text-gray-600 uppercase tracking-wider">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Projects</span>
      </Link>

      {/* Project Banner Header */}
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="min-w-0 space-y-2">
          {/* Tagline */}
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Project Workspace</span>
          </div>

          {/* Title row */}
          <div className="flex items-center space-x-2.5">
            <h1 className="text-2xl font-extrabold text-gray-900 leading-none">
              {project.name}
            </h1>
            <div className="shrink-0 flex items-center">
              {getStatusBadge(project.status)}
            </div>
          </div>

          {/* Metadata info */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-gray-400 font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1 cursor-pointer hover:text-[#0066fe]" onClick={handleOpenRepo}>
              <Github className="h-4 w-4 text-gray-300" />
              {project.repository}
            </span>
            <span>•</span>
            <span>Owner: <span className="text-gray-600 font-semibold">{project.owner}</span></span>
            <span>•</span>
            <span>Last Indexed: <span className="text-gray-600 font-semibold">{project.lastUpdated}</span></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 shrink-0">
          <Button variant="secondary" icon={<Network className="h-3.5 w-3.5" />} onClick={handleViewGraph}>
            View Graph
          </Button>
          <Button variant="secondary" icon={<ExternalLink className="h-3.5 w-3.5" />} onClick={handleOpenRepo}>
            Open Repo
          </Button>
          <Button icon={<Sparkles className="h-3.5 w-3.5" />} onClick={handleAskAI}>
            Ask AI
          </Button>
        </div>
      </div>

      {/* Tab Selectors */}
      <Tabs tabs={tabOptions} activeTabId={activeTab} onChange={setActiveTab} />

      {/* Tab Panels */}
      <div className="w-full">
        
        {/* OVERVIEW PANEL */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Col: AI Summary & Architecture */}
            <div className="lg:col-span-8 space-y-6">
              {/* AI Briefing */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-[#0066fe] uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  <span>AI Project Briefing</span>
                </div>
                <p className="text-[13px] text-gray-600 italic leading-relaxed">
                  "{project.aiSummary}"
                </p>
              </div>

              {/* Architecture Description */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Architecture Overview
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-normal">
                  {project.architectureDescription}
                </p>
              </div>

              {/* Documents List */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Ingested Knowledge Documents
                </h3>
                <div className="divide-y divide-gray-150 text-xs">
                  {project.documents.map((doc) => (
                    <div key={doc.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                      <div className="flex items-center space-x-2 min-w-0">
                        <FileText className="h-4 w-4 text-gray-400 shrink-0" />
                        <span className="font-bold text-gray-900 truncate">{doc.name}</span>
                        <Badge variant="grey">{doc.type}</Badge>
                      </div>
                      <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <span>{doc.nodesCount} Graph Nodes</span>
                        <span>•</span>
                        <span>{doc.lastUpdated}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Health stats & Contributors */}
            <div className="lg:col-span-4 space-y-6">
              {/* Knowledge Health Mini metrics */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Knowledge Health Metrics
                </h3>

                <div className="space-y-3 text-xs select-none">
                  {/* Coverage */}
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Doc Coverage</span>
                      <span>{project.knowledgeHealth.documentationCoverage}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div className="bg-[#0066fe] h-full rounded-full" style={{ width: `${project.knowledgeHealth.documentationCoverage}%` }} />
                    </div>
                  </div>

                  {/* Redundancy */}
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Contributor Redundancy</span>
                      <span>{project.knowledgeHealth.contributorRedundancy}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div className="bg-[#0066fe] h-full rounded-full" style={{ width: `${project.knowledgeHealth.contributorRedundancy}%` }} />
                    </div>
                  </div>

                  {/* Success rate */}
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      <span>Indexing Success Rate</span>
                      <span>{project.knowledgeHealth.indexingSuccessRate}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div className="bg-[#0066fe] h-full rounded-full" style={{ width: `${project.knowledgeHealth.indexingSuccessRate}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contributors list */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Active Contributors
                </h3>

                <div className="space-y-3.5 select-none text-xs">
                  {project.contributors.map((contrib) => (
                    <div key={contrib.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <Avatar
                          initials={contrib.initials}
                          avatarColor={contrib.avatarColor}
                          title={contrib.name}
                          className="h-7 w-7 text-[9px] font-extrabold"
                        />
                        <div className="min-w-0">
                          <span className="font-bold text-gray-900 block leading-tight mb-0.5">{contrib.name}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase">{contrib.role}</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider shrink-0 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">
                        {contrib.contributions} commits
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related metadata */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3 text-xs">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Linked Framework Context
                </h3>
                <div className="space-y-3 bg-gray-50/40 p-3 rounded-lg border border-gray-100">
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Related Projects</span>
                    <div className="flex flex-wrap gap-1">
                      {project.relatedProjects.map(proj => (
                        <span key={proj} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[9.5px] font-bold text-gray-500">{proj}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Related People</span>
                    <div className="flex flex-wrap gap-1">
                      {project.relatedPeople.map(peop => (
                        <span key={peop} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[9.5px] font-bold text-gray-500">{peop}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* CODEBASE PANEL */}
        {activeTab === 'codebase' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Repositories & Commits */}
            <div className="lg:col-span-8 space-y-6">
              {/* Repositories */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Repository Modules
                </h3>
                <div className="space-y-2 select-none text-xs">
                  {project.repositoriesList.map((repo) => (
                    <div key={repo} className="flex items-center justify-between p-3 border border-gray-150 hover:border-blue-500 rounded-lg transition-colors bg-gray-50/30">
                      <div className="flex items-center space-x-2 font-bold text-gray-900">
                        <Github className="h-4 w-4 text-gray-400" />
                        <span>{repo}</span>
                      </div>
                      <Badge variant="green">Indexed</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Commits */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Recent Commit Ingestion
                </h3>
                
                <div className="divide-y divide-gray-100 text-xs">
                  {project.commits.map((commit) => (
                    <div key={commit.hash} className="py-3 flex items-start justify-between gap-3 first:pt-0 last:pb-0">
                      <div className="flex items-start space-x-2.5 min-w-0">
                        <GitCommit className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-bold text-gray-900 block leading-tight mb-0.5">{commit.message}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{commit.author}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <code className="text-[10px] text-gray-400 font-bold bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded">{commit.hash}</code>
                        <span className="text-[9px] text-gray-400 font-bold uppercase block mt-1">{commit.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Architecture Decisions (ADRs) */}
            <div className="lg:col-span-4 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Architecture Decisions (ADRs)
              </h3>

              <div className="space-y-4 select-none text-xs">
                {project.architectureDecisions.map((adr) => (
                  <div key={adr.id} className="p-3 bg-gray-50/40 border border-gray-100 rounded-lg space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0066fe]">{adr.id}</span>
                      <Badge variant={adr.status === 'Approved' ? 'green' : 'cyan'}>{adr.status}</Badge>
                    </div>
                    <h4 className="font-bold text-gray-900 leading-tight">{adr.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed italic">"{adr.summary}"</p>
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block pt-1 border-t border-gray-100/50">{adr.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMMS PANEL */}
        {activeTab === 'comms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Slack Discussions */}
            <div className="lg:col-span-7 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Slack Discussions Ingested
              </h3>

              <div className="divide-y divide-gray-100 text-xs select-none">
                {project.slackDiscussions.map((slack) => (
                  <div key={slack.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 font-bold text-gray-800">
                        <MessageSquare className="h-4 w-4 text-pink-500" />
                        <span>{slack.channel}</span>
                      </div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase">{slack.timestamp}</span>
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed font-normal bg-gray-50/40 p-2.5 rounded-lg border border-gray-100">
                      {slack.summary}
                    </p>

                    <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <span>Participants:</span>
                      <div className="flex -space-x-1">
                        {slack.participants.map(p => (
                          <Avatar
                            key={p}
                            initials={p.split(' ').map(n => n[0]).join('')}
                            avatarColor="bg-gray-100 text-gray-700"
                            title={p}
                            className="h-5 w-5 text-[8px] font-extrabold ring-2 ring-white border-none shadow-none"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Github Issues */}
            <div className="lg:col-span-5 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Workspace Issues
              </h3>

              <div className="divide-y divide-gray-150 text-xs">
                {project.issues.map((issue) => (
                  <div key={issue.id} className="py-3 flex items-start justify-between gap-3 first:pt-0 last:pb-0 select-none">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-gray-500">{issue.id}</span>
                        <h4 className="font-bold text-gray-900 truncate leading-none">{issue.title}</h4>
                      </div>
                      <div className="flex items-center space-x-2 text-[9px] text-gray-400 font-bold uppercase tracking-wider">
                        <span>Assignee: <span className="text-gray-600 font-semibold">{issue.assignee}</span></span>
                        <span>•</span>
                        <Badge variant={issue.priority === 'High' ? 'red' : 'grey'}>
                          {issue.priority} Priority
                        </Badge>
                      </div>
                    </div>
                    <Badge variant={issue.status === 'Open' ? 'cyan' : 'green'}>{issue.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RISKS PANEL */}
        {activeTab === 'risks' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Knowledge Risks */}
            <div className="lg:col-span-7 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Identified Knowledge Risks
              </h3>

              <div className="space-y-3 select-none text-xs">
                {project.knowledgeRisks.map((risk) => (
                  <div key={risk.id} className={`flex items-start space-x-3 p-3.5 border rounded-xl shadow-sm ${getRiskBg(risk.type)}`}>
                    {getRiskIcon(risk.type)}
                    <div>
                      <h4 className="font-bold uppercase text-[10px] tracking-wider mb-0.5 leading-none">
                        {risk.type} Alert
                      </h4>
                      <p className="text-[12px] leading-relaxed font-semibold">
                        {risk.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: History Timeline */}
            <div className="lg:col-span-5 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Project Milestone Ingestion
              </h3>

              <div className="relative border-l border-gray-100 ml-2 pl-4 space-y-4 text-xs select-none">
                {project.timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-[#0066fe] ring-4 ring-white shrink-0" />
                    <div>
                      <span className="text-[9.5px] text-[#0066fe] font-black block tracking-wider uppercase leading-none mb-1">
                        {item.date}
                      </span>
                      <h4 className="font-bold text-gray-900 leading-tight mb-0.5">{item.event}</h4>
                      <p className="text-[11px] text-gray-400 font-semibold leading-normal">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default ProjectDetails;
