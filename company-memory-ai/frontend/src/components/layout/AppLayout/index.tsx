import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../Sidebar';
import TopNavbar from '../TopNavbar';
import CommandBar from '../CommandBar';
import FooterStatusBar from '../FooterStatusBar';
import { useKeyPress } from '../../../hooks/useKeyPress';

export function AppLayout() {
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const navigate = useNavigate();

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

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white font-sans text-gray-900 antialiased">
      {/* Sidebar (Left) */}
      <Sidebar />

      {/* Main Workspace Frame (Right) */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Navbar */}
        <TopNavbar onSearchClick={() => setIsCommandBarOpen(true)} />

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
