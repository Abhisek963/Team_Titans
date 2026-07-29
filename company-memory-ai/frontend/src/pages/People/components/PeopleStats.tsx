import React from 'react';
import { Users, Zap, ShieldCheck, AlertTriangle } from 'lucide-react';
import StatCard from '@/components/cards/StatCard';

interface PeopleStatsProps {
  totalCount?: number;
  activeCount?: number;
  ownersCount?: number;
  atRiskPercentage?: string | number;
}

export function PeopleStats({
  totalCount = 1284,
  activeCount = 428,
  ownersCount = 84,
  atRiskPercentage = '12%'
}: PeopleStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {/* Total Members */}
      <StatCard
        title="Total Members"
        value={totalCount.toLocaleString()}
        icon={<Users className="h-5 w-5 text-[#0066fe]" />}
        iconBgColor="bg-[#edf4ff]"
        valueColor="text-gray-900"
      />

      {/* Active Contributors */}
      <StatCard
        title="Active Contributors"
        value={activeCount.toLocaleString()}
        icon={<Zap className="h-5 w-5 text-[#0066fe]" />}
        iconBgColor="bg-[#edf4ff]"
        valueColor="text-gray-900"
      />

      {/* Knowledge Owners */}
      <StatCard
        title="Knowledge Owners"
        value={ownersCount.toLocaleString()}
        icon={<ShieldCheck className="h-5 w-5 text-[#0066fe]" />}
        iconBgColor="bg-[#edf4ff]"
        valueColor="text-gray-900"
      />

      {/* At-Risk Knowledge */}
      <StatCard
        title="At-Risk Knowledge"
        value={typeof atRiskPercentage === 'number' ? `${atRiskPercentage}%` : atRiskPercentage}
        icon={<AlertTriangle className="h-5 w-5 text-[#dc2626]" />}
        iconBgColor="bg-[#feecee]"
        valueColor="text-[#dc2626]"
      />
    </div>
  );
}

export default PeopleStats;
