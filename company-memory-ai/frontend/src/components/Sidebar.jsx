import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Sparkles,
  Home,
  Search,
  Network,
  Folder,
  Users,
  FileText,
  Lightbulb,
  History,
  Settings,
  User,
} from 'lucide-react';

export default function Sidebar() {
  const mainNavItems = [
    { name: 'AI Workspace', path: '/dashboard', icon: Home },
    { name: 'Search Knowledge', path: '/search', icon: Search },
    { name: 'Knowledge Graph', path: '/graph', icon: Network },
    { name: 'Projects', path: '/projects', icon: Folder },
    { name: 'People', path: '/profile', icon: Users },
    { name: 'Sources', path: '/integrations', icon: FileText },
    { name: 'Insights', path: '/chat', icon: Lightbulb },
    { name: 'Activity', path: '/admin', icon: History },
  ];

  return (
    <aside className="w-[76px] hover:w-64 shrink-0 min-h-screen bg-white border-r border-gray-100 flex flex-col justify-between py-6 px-3 hover:px-4 transition-all duration-300 ease-in-out group/sidebar relative z-25 shadow-[2px_0_12px_rgba(0,0,0,0.01)] hover:shadow-[6px_0_24px_rgba(0,0,0,0.02)]">
      <div className="flex flex-col w-full space-y-7">
        {/* Logo and Brand Header */}
        <div className="flex items-center w-full px-1 group-hover/sidebar:px-2 transition-all duration-300">
          <div className="h-10 w-10 bg-[#0265d2] rounded-xl flex items-center justify-center shadow-sm shrink-0 mx-auto group-hover/sidebar:mx-0 transition-all duration-300">
            <Sparkles className="h-5 w-5 text-white stroke-[2.5]" />
          </div>
          <span className="font-bold text-[17px] text-gray-900 tracking-tight opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-3">
            OmniMemory
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col w-full space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center h-11 transition-all duration-200 mx-auto w-11 group-hover/sidebar:w-full group-hover/sidebar:mx-0 relative ${
                    isActive
                      ? 'bg-[#0265d2] text-white rounded-full group-hover/sidebar:rounded-xl group-hover/sidebar:bg-slate-100 group-hover/sidebar:text-gray-900 font-semibold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50 rounded-xl'
                  }`
                }
              >
                {/* Centered Icon wrapper */}
                <div className="h-11 w-11 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 stroke-[2]" />
                </div>
                {/* Fading Label Text */}
                <span className="opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-2">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Settings & User Profile Footer */}
      <div className="flex flex-col w-full">
        {/* Settings Tab */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center h-11 transition-all duration-200 mx-auto w-11 group-hover/sidebar:w-full group-hover/sidebar:mx-0 relative ${
              isActive
                ? 'bg-[#0265d2] text-white rounded-full group-hover/sidebar:rounded-xl group-hover/sidebar:bg-slate-100 group-hover/sidebar:text-gray-900 font-semibold'
                : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50 rounded-xl'
            }`
          }
        >
          <div className="h-11 w-11 flex items-center justify-center shrink-0">
            <Settings className="h-5 w-5 stroke-[2]" />
          </div>
          <span className="opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-2">
            Settings
          </span>
        </NavLink>

        <div className="border-t border-gray-100 my-3 mx-1"></div>

        {/* Circular Avatar User Silhouette */}
        <div className="flex items-center w-full mx-auto w-11 group-hover/sidebar:w-full group-hover/sidebar:mx-0 h-11 transition-all duration-200 cursor-pointer">
          <div className="h-10 w-10 rounded-full bg-[#0265d2] flex items-center justify-center text-white shrink-0 mx-auto group-hover/sidebar:mx-0 transition-all duration-300 shadow-sm">
            <User className="h-5 w-5 text-white stroke-[2]" />
          </div>
          <span className="opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-3 text-[14px] text-gray-700 font-semibold">
            Architect
          </span>
        </div>
      </div>
    </aside>
  );
}
