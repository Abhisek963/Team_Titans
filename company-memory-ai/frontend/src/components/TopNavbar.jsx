import React from 'react';
import { Bell, ChevronRight, Search, HelpCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function TopNavbar() {
  const location = useLocation();

  // Dynamic breadcrumb labels based on active route
  const getBreadcrumbs = () => {
    const base = <span className="text-gray-400 font-medium">OmniMemory</span>;
    const divider = <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />;
    
    let pageLabel = 'Overview';
    let customBase = null;

    switch (location.pathname) {
      case '/dashboard':
        pageLabel = 'AI Workspace';
        break;
      case '/graph':
        pageLabel = 'Knowledge Graph';
        break;
      case '/projects':
        pageLabel = 'Projects';
        break;
      case '/search':
        pageLabel = 'Search';
        break;
      case '/profile':
        pageLabel = 'People';
        break;
      case '/integrations':
        pageLabel = 'Integrations';
        break;
      case '/settings':
        pageLabel = 'Settings';
        break;
      case '/chat':
        pageLabel = 'Insights';
        break;
      case '/admin':
        pageLabel = 'Activity';
        break;
      default:
        customBase = <span className="text-gray-400 font-medium">Knowledge Hub</span>;
        pageLabel = 'Overview';
    }

    return (
      <>
        {customBase || base}
        {divider}
        <span className="text-gray-900 font-semibold">{pageLabel}</span>
      </>
    );
  };

  return (
    <header className="h-16 bg-white px-8 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-sm">
        {getBreadcrumbs()}
      </div>

      {/* Middle Command Search bar */}
      <div className="hidden md:flex items-center">
        <div className="relative flex items-center bg-gray-50/80 border border-gray-200/60 rounded-lg px-3 py-1.5 w-60 cursor-pointer hover:bg-gray-100/50 hover:border-gray-300/80 transition-all duration-200">
          <Search className="h-4 w-4 text-gray-400 shrink-0" />
          <div className="flex items-center justify-between w-full pl-2 text-[11px] text-gray-400 font-medium select-none">
            <span>Press</span>
            <div className="flex items-center space-x-0.5 mx-1">
              <kbd className="px-1 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-semibold shadow-sm leading-none">⌘</kbd>
              <kbd className="px-1 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-semibold shadow-sm leading-none">K</kbd>
            </div>
            <span>to search</span>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="text-gray-500 hover:text-gray-800 relative p-1.5 rounded-full hover:bg-gray-50 transition-colors">
          <Bell className="h-5 w-5 stroke-[2]" />
        </button>

        {/* Help Circle */}
        <button className="text-gray-500 hover:text-gray-800 relative p-1.5 rounded-full hover:bg-gray-50 transition-colors">
          <HelpCircle className="h-5 w-5 stroke-[2]" />
        </button>
      </div>
    </header>
  );
}
