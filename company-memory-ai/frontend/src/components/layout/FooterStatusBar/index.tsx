import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { mockLiveEvents } from '../../../services/mockData';

export function FooterStatusBar() {
  const [eventIndex, setEventIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setEventIndex((prev) => (prev + 1) % mockLiveEvents.length);
        setFade(true);
      }, 200); // Duration of fade-out before changing content
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const currentEvent = mockLiveEvents[eventIndex];

  return (
    <footer className="h-10 bg-white border-t border-[#e5e7eb] px-6 flex items-center justify-between text-xs text-gray-500 select-none">
      <div className="flex items-center space-x-6 w-full overflow-hidden">
        {/* Pulsing indicator */}
        <div className="flex items-center space-x-2 shrink-0 text-[#0066fe] font-bold tracking-wide uppercase text-[10px]">
          <RefreshCw className="h-3 w-3 animate-[spin_4s_linear_infinite]" />
          <span>Live Events</span>
        </div>
        
        {/* Divider line */}
        <div className="h-4 w-px bg-gray-200 shrink-0" />

        {/* Cycling event log */}
        <div
          className={`flex items-center space-x-3.5 transition-opacity duration-200 truncate ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="font-bold text-gray-400 shrink-0">{currentEvent.time}</span>
          <span className="text-gray-700 truncate font-medium">{currentEvent.message}</span>
        </div>
      </div>

      {/* Right side version status */}
      <div className="shrink-0 text-[10px] text-gray-400 font-semibold uppercase tracking-wider hidden sm:block">
        Indexing: ACTIVE
      </div>
    </footer>
  );
}

export default FooterStatusBar;
