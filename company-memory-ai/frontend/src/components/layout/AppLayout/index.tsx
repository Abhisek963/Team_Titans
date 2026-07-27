import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../Sidebar';
import TopNavbar from '../TopNavbar';
import CommandBar from '../CommandBar';
import FooterStatusBar from '../FooterStatusBar';
import { useKeyPress } from '../../../hooks/useKeyPress';
import { BreadcrumbPath } from '../Breadcrumbs';

export function AppLayout() {
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Bind Ctrl+K to toggle CommandBar globally
  useKeyPress('k', () => {
    setIsCommandBarOpen((prev) => !prev);
  }, 'ctrl');

  const handleSelectNode = (nodeId: string) => {
    navigate('/graph');
    
    // Dispatch custom event to notify graph page selection
    setTimeout(() => {
      const event = new CustomEvent('select-graph-node', { detail: { nodeId } });
      window.dispatchEvent(event);
    }, 120);
  };

  const getBreadcrumbs = (): BreadcrumbPath[] => {
    const base = { label: 'OmniMemory', url: '/' };
    switch (location.pathname) {
      case '/search':
        return [base, { label: 'Search' }];
      case '/dashboard':
        return [base, { label: 'AI Workspace' }];
      case '/canvas':
        return [base, { label: 'Intelligence Canvas' }];
      case '/graph':
        return [base, { label: 'Knowledge Graph' }];
      case '/projects':
        return [base, { label: 'Projects' }];
      case '/people':
        return [base, { label: 'People' }];
      case '/integrations':
        return [base, { label: 'Integrations' }];
      case '/settings':
        return [base, { label: 'Settings' }];
      default:
        return [base];
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white font-sans text-gray-900 antialiased">
      {/* Sidebar (Left) */}
      <Sidebar />

      {/* Main Workspace Frame (Right) */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Navbar */}
        <TopNavbar
          onSearchClick={() => setIsCommandBarOpen(true)}
          breadcrumbs={getBreadcrumbs()}
        />

        {/* Workspace body */}
        <main className="flex-1 overflow-hidden relative">
          <Outlet />
        </main>

        {/* Footer Status Log Ticker */}
        <FooterStatusBar />
      </div>

      {/* Ctrl+K Search Modal */}
      <CommandBar
        isOpen={isCommandBarOpen}
        onClose={() => setIsCommandBarOpen(false)}
        onSelectNode={handleSelectNode}
      />
    </div>
  );
}

export default AppLayout;
