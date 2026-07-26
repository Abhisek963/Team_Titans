import React from 'react';

interface ActivityEvent {
  time: string;
  title: string;
  description: string;
  type?: 'completed' | 'warning' | 'pending';
}

interface ActivityTimelineProps {
  events: ActivityEvent[];
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'completed': return 'bg-[#0066fe]';
      case 'warning': return 'bg-[#ea580c]';
      case 'pending': return 'bg-[#cbd5e1]';
      default: return 'bg-[#0066fe]';
    }
  };

  return (
    <div className="relative border-l-2 border-slate-100 pl-5 ml-2.5 space-y-6">
      {events.map((event, idx) => (
        <div key={idx} className="relative">
          {/* Node marker */}
          <span className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${getMarkerColor(event.type || 'completed')}`} />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider select-none">
              {event.time}
            </span>
            <span className="text-[13.5px] font-bold text-gray-900 mt-0.5">
              {event.title}
            </span>
            <span className="text-xs text-gray-500 mt-1 leading-relaxed">
              {event.description}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ActivityTimeline;
