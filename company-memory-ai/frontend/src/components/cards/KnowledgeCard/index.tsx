import React from 'react';
import { BookOpen } from 'lucide-react';

interface KnowledgeCardProps {
  title: string;
  topic: string;
  count: number;
}

export function KnowledgeCard({ title, topic, count }: KnowledgeCardProps) {
  return (
    <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-4 flex items-center space-x-3.5">
      <div className="h-10 w-10 bg-[#eff6ff] rounded-lg flex items-center justify-center text-[#0066fe]">
        <BookOpen className="h-5 w-5" />
      </div>
      <div>
        <h4 className="font-semibold text-sm text-gray-900">
          {title}
        </h4>
        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
          {count} {topic}
        </p>
      </div>
    </div>
  );
}

export default KnowledgeCard;
