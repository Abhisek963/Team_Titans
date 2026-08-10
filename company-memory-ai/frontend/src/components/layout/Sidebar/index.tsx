import { NavLink, Link } from 'react-router-dom';
import {
  Cpu,
  Search,
  Sparkles,
  Network,
  FolderClosed,
  Users,
  Blocks,
  Settings,
  LogOut,
  User2,
  Upload,
  History,
  Shield
} from 'lucide-react';

// Static styling constants to prevent allocation on re-render frames
const BASE_NAV_STYLE = "flex items-center h-10 px-3 transition-all duration-150 rounded-lg group select-none";
const ACTIVE_NAV_STYLE = `${BASE_NAV_STYLE} bg-[#0066fe] text-white shadow-sm font-semibold`;
const INACTIVE_NAV_STYLE = `${BASE_NAV_STYLE} text-gray-600 hover:text-gray-900 hover:bg-[#e5e7eb] font-medium`;

export interface SidebarConfigItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarProps {
  items?: SidebarConfigItem[];
}

const defaultSidebarItems: SidebarConfigItem[] = [
  { name: 'Search', path: '/search', icon: Search },
  { name: 'AI Workspace', path: '/dashboard', icon: Sparkles },
  { name: 'Intelligence Canvas', path: '/canvas', icon: Cpu },
  { name: 'Knowledge Graph', path: '/graph', icon: Network },
  { name: 'Projects', path: '/projects', icon: FolderClosed },
  { name: 'People', path: '/people', icon: Users },
  { name: 'Integrations', path: '/integrations', icon: Blocks },
  { name: 'Upload', path: '/upload', icon: Upload },
  { name: 'Activity', path: '/activity', icon: History },
  { name: 'Team', path: '/admin', icon: Shield },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function Sidebar({ items = defaultSidebarItems }: SidebarProps) {
  return (
    <aside className="w-[76px] hover:w-60 shrink-0 min-h-screen bg-[#f3f4f6] border-r border-[#e5e7eb] flex flex-col justify-between py-6 px-3 transition-all duration-300 ease-in-out group/sidebar relative z-30 shadow-[2px_0_12px_rgba(0,0,0,0.01)] hover:shadow-[6px_0_24px_rgba(0,0,0,0.02)]">
      <div className="flex flex-col w-full space-y-6">
        {/* Brand Header */}
        <div className="flex items-center w-full px-2">
          {/* Logo container */}
          <div className="h-9 w-9 bg-[#0066fe] rounded-lg flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,102,254,0.2)]">
            <Cpu className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-[17px] text-gray-900 tracking-tight opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-3 select-none">
            OmniMemory
          </span>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col w-full space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => isActive ? ACTIVE_NAV_STYLE : INACTIVE_NAV_STYLE}
              >
                <div className="flex items-center justify-center shrink-0 w-5 h-5">
                  <Icon className="h-5 w-5 stroke-[2]" />
                </div>
                <span className="opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 ml-0 group-hover/sidebar:ml-3 text-sm">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User profile section */}
      <div className="flex flex-col w-full border-t border-[#e5e7eb] pt-4 px-2 space-y-3">
        <div className="flex items-center justify-between">
          <Link to="/profile" className="flex items-center min-w-0 group/profile cursor-pointer">
            {/* Blue profile avatar */}
            <div className="h-8 w-8 rounded-full bg-[#0066fe] group-hover/profile:bg-[#0058e0] flex items-center justify-center text-white shrink-0 shadow-sm transition-colors">
              <User2 className="h-4.5 w-4.5" />
            </div>
            
            <div className="ml-0 group-hover/sidebar:ml-3 opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden whitespace-nowrap transition-all duration-300 flex flex-col min-w-0 select-none">
              <span className="text-xs font-bold text-gray-900 group-hover/profile:text-[#0066fe] truncate leading-none mb-0.5 transition-colors">
                Admin
              </span>
              <span className="text-[8px] font-bold text-gray-400 tracking-wider uppercase leading-none">
                ENTERPRISE
              </span>
            </div>
          </Link>

          {/* Logout button */}
          <button
            title="Log Out"
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-[#e5e7eb] transition-all opacity-0 group-hover/sidebar:opacity-100 w-0 group-hover/sidebar:w-auto overflow-hidden shrink-0 outline-none focus-visible:ring-1 focus-visible:ring-[#0066fe]"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
