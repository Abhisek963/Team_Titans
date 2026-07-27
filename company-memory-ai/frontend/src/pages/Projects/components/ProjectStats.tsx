import React from 'react';
import { Rocket, FolderDown, GitBranch, BarChart3 } from 'lucide-react';
import StatCard from './StatCard';

interface ProjectStatsProps {
  activeCount: number;
  archivedCount: number;
  reposCount: number;
  coverageValue: number;
  activeTrendText?: string;
  archivedStatusText?: string;
  reposSyncText?: string;
}

export function ProjectStats({
  activeCount,
  archivedCount,
  reposCount,
  coverageValue,
  activeTrendText = '+3 this month',
  archivedStatusText = 'Stable',
  reposSyncText = '98% Synced',
}: ProjectStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      <StatCard
        title="Active Projects"
        value={activeCount}
        badgeText={activeTrendText}
        badgeColor="amber"
        icon={<Rocket className="h-4.5 w-4.5 text-[#0066fe] stroke-[2]" />}
      />
      <StatCard
        title="Archived"
        value={archivedCount}
        badgeText={archivedStatusText}
        badgeColor="gray"
        icon={<FolderDown className="h-4.5 w-4.5 text-gray-400 stroke-[2]" />}
      />
      <StatCard
        title="Connected Repos"
        value={reposCount}
        badgeText={reposSyncText}
        badgeColor="blue"
        icon={<GitBranch className="h-4.5 w-4.5 text-gray-600 stroke-[2]" />}
      />
      <StatCard
        title="Knowledge Coverage"
        value={`${coverageValue}%`}
        showProgress={true}
        progressValue={coverageValue}
        progressColor="bg-gradient-to-r from-red-500 to-orange-500"
        icon={<BarChart3 className="h-4.5 w-4.5 text-red-500 stroke-[2]" />}
      />
    </div>
  );
}

export default ProjectStats;
