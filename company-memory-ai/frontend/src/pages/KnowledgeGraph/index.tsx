import React, { useState, useEffect } from 'react';
import { mockNodes, mockLinks } from '../../mocks/mockGraph';
import { mockNodeDetails } from '../../services/mockData'; // node profiles metadata
import { GraphNode, NodeType } from '../../types';
import KnowledgeGraphCanvas from '../../components/graph/KnowledgeGraph';
import Filters from '../../components/graph/Filters';
import Legend from '../../components/graph/Legend';
import NodeDetails from '../../components/graph/NodeDetails';

export function KnowledgeGraphPage() {
  const [nodes, setNodes] = useState<GraphNode[]>(mockNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('auth-service-core');
  const [isDetailsOpen, setIsDetailsOpen] = useState(true);

  const [activeFilters, setActiveFilters] = useState<Record<NodeType, boolean>>({
    project: true,
    person: true,
    repo: true,
    doc: true,
    decision: true
  });

  // Listen for global custom event selection triggers (e.g. from CommandBar search)
  useEffect(() => {
    const handleSelectEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ nodeId: string }>;
      if (customEvent.detail && customEvent.detail.nodeId) {
        handleSelectNode(customEvent.detail.nodeId);
      }
    };
    window.addEventListener('select-graph-node', handleSelectEvent);
    return () => {
      window.removeEventListener('select-graph-node', handleSelectEvent);
    };
  }, []);

  const handleUpdateNodeCoordinates = (id: string, x: number, y: number) => {
    setNodes((prev) =>
      prev.map((node) => (node.id === id ? { ...node, x, y } : node))
    );
  };

  const handleToggleFilter = (type: NodeType) => {
    setActiveFilters((prev) => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    setIsDetailsOpen(true);
  };

  const selectedNodeDetails = selectedNodeId ? mockNodeDetails[selectedNodeId] : null;

  return (
    <div className="h-full flex flex-col lg:flex-row min-w-0 overflow-hidden select-none bg-white relative">
      
      {/* 1. SVG Graph Work Area (Left/Center) */}
      <div className="flex-1 min-w-0 h-[60vh] lg:h-full relative p-4 bg-white flex flex-col justify-between">
        
        {/* Floating filters overlay */}
        <div className="absolute top-6 left-6 z-10 flex flex-col space-y-4">
          <Filters
            activeFilters={activeFilters}
            onToggleFilter={handleToggleFilter}
          />
        </div>

        {/* Real-time status pulse indicator (bottom-left) */}
        <div className="absolute bottom-6 left-6 z-10 flex items-center space-x-2 bg-white/90 backdrop-blur-sm border border-[#e5e7eb] rounded-lg px-3 py-1.5 shadow-sm">
          <span className="h-1.5 w-6 rounded bg-[#0066fe] animate-[pulse_1.5s_ease-in-out_infinite]" />
          <span className="text-[9.5px] font-bold text-gray-500 uppercase tracking-wider pl-0.5">
            Real-Time Indexing...
          </span>
        </div>

        {/* Core Canvas */}
        <KnowledgeGraphCanvas
          nodes={nodes}
          links={mockLinks}
          selectedNodeId={selectedNodeId}
          onSelectNode={handleSelectNode}
          activeFilters={activeFilters}
          onUpdateNodeCoordinates={handleUpdateNodeCoordinates}
        />
      </div>

      {/* 2. Side Details drawer (Right) */}
      <div
        className={`w-full lg:w-96 shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#e5e7eb] h-[40vh] lg:h-full transition-all duration-200 ease-in-out overflow-hidden flex flex-col justify-between ${
          isDetailsOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 lg:w-0 border-l-0'
        }`}
      >
        <div className="flex-1 overflow-hidden">
          <NodeDetails
            data={selectedNodeDetails}
            onClose={() => setIsDetailsOpen(false)}
            onAskQuestion={(question) => {
              alert(`Omni AI Agent: Processing question "${question}" for ${selectedNodeDetails?.title}...`);
            }}
          />
        </div>
        
        {/* Graph Legend placed at the bottom of the details drawer for clean presentation */}
        <div className="p-4 border-t border-slate-100 bg-[#f9fafb]">
          <Legend />
        </div>
      </div>

    </div>
  );
}

export default KnowledgeGraphPage;
