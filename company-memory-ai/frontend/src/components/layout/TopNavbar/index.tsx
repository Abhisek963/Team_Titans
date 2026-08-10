import React from 'react';
import { Bell, HelpCircle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs, { BreadcrumbPath } from '../Breadcrumbs';

interface TopNavbarProps {
  onSearchClick: () => void;
  breadcrumbs?: BreadcrumbPath[];
}

const defaultBreadcrumbs: BreadcrumbPath[] = [
  { label: 'OmniMemory', url: '/' },
  { label: 'Knowledge Graph' }
];

export function TopNavbar({
  onSearchClick,
  breadcrumbs = defaultBreadcrumbs
}: TopNavbarProps) {
  return (
    <header className="h-14 bg-white border-b border-[#e5e7eb] px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Breadcrumbs trail */}
      <div className="flex items-center">
        <Breadcrumbs paths={breadcrumbs} />
      </div>

      {/* Action utilities */}
      <div className="flex items-center space-x-3.5">
        {/* Search Pill Trigger */}
        <button
          onClick={onSearchClick}
          className="flex items-center bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:border-gray-300 rounded-lg px-2.5 py-1.5 w-52 md:w-56 text-left cursor-pointer transition-all duration-150 group"
        >
          <Search className="h-3.5 w-3.5 text-gray-400 shrink-0 group-hover:text-gray-600" />
          <div className="flex items-center justify-between w-full pl-2 text-[11px] text-gray-400 font-medium select-none group-hover:text-gray-500">
            <span>Press</span>
            <div className="flex items-center space-x-0.5 mx-1 font-sans">
              <kbd className="px-1 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-bold shadow-sm leading-none">⌘</kbd>
              <kbd className="px-1 py-0.5 bg-white border border-gray-200 rounded text-[9px] font-bold shadow-sm leading-none">K</kbd>
            </div>
            <span>to search</span>
          </div>
        </button>

        {/* Action icons */}
        <div className="flex items-center space-x-2">
          {/* Notification bell */}
          <Link
            to="/notifications"
            className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-700 relative transition-all duration-150"
            title="Notifications"
          >
            <Bell className="h-5 w-5 stroke-[2]" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-[#0066fe] rounded-full ring-2 ring-white" />
          </Link>

          {/* Help Center */}
          <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-700 transition-all duration-150">
            <HelpCircle className="h-5 w-5 stroke-[2]" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default TopNavbar;
