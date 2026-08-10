import React, { useState, useEffect } from 'react';
import { mockNodes, mockLinks } from '../../mocks/mockGraph';
import { mockNodeDetails } from '../../services/mockData';
import { GraphNode, GraphLink, NodeType } from '../../types';
import KnowledgeGraphCanvas from '../../components/graph/KnowledgeGraph';
import Filters from '../../components/graph/Filters';
import Legend from '../../components/graph/Legend';
import NodeDetails from '../../components/graph/NodeDetails';
import api from '../../services/api';

export function KnowledgeGraphPage() {
  const [nodes, setNodes] = useState<GraphNode[]>(mockNodes);
  const [links, setLinks] = useState<GraphLink[]>(mockLinks);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('auth-service-core');
  const [isDetailsOpen, setIsDetailsOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [graphStatus, setGraphStatus] = useState<'live' | 'fallback' | 'checking'>('checking');

  const [activeFilters, setActiveFilters] = useState<Record<NodeType, boolean>>({
    project: true,
    person: true,
    repo: true,
    doc: true,
    decision: true
  });

  // Fetch live Neo4j graph data from backend
  useEffect(() => {
    fetchGraphData();
    probeGraphStatus();
  }, []);

  const probeGraphStatus = async () => {
    try {
      const res = await api.get('/graph/status');
      setGraphStatus(res?.connected ? 'live' : 'fallback');
    } catch {
      setGraphStatus('fallback');
    }
  };

  const fetchGraphData = async () => {
    setLoading(true);
    try {
      const data = await api.get('/graph');
      if (data && data.nodes && data.nodes.length > 0) {
        // Map backend graph structure to frontend GraphNode schema
        const fetchedNodes: GraphNode[] = data.nodes.map((n: any, idx: number) => ({
          id: n.id || `node-${idx}`,
          label: n.name || n.properties?.name || n.properties?.title || n.id,
          type: (n.label?.toLowerCase() || n.type?.toLowerCase() || 'repo') as NodeType,
          val: n.val || 15,
          color: n.color || '#0066fe',
          x: (idx % 4) * 200 + 100,
          y: Math.floor(idx / 4) * 150 + 100,
        }));

        const fetchedLinks: GraphLink[] = (data.edges || data.relationships || []).map((e: any, idx: number) => ({
          source: e.source || e.from,
          target: e.target || e.to,
          type: e.type || e.rel || 'CONNECTED_TO',
        }));

        if (fetchedNodes.length > 0) {
          setNodes(fetchedNodes);
        }
        if (fetchedLinks.length > 0) {
          setLinks(fetchedLinks);
        }
      }
    } catch (e) {
      // Fallback to mockNodes/mockLinks
    } finally {
      setLoading(false);
    }
  };

  // Listen for global custom event selection triggers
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
      <div className="flex-1 relative h-full bg-[#f8fafc] border-r border-slate-200">
        
        {/* Top-left Filters Toolbar */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <Filters activeFilters={activeFilters} onToggle={handleToggleFilter} />
          {/* Neo4j connection status banner */}
          {graphStatus === 'live' && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded-lg text-[10px] font-semibold text-emerald-700 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Neo4j Live
            </div>
          )}
          {graphStatus === 'fallback' && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-lg text-[10px] font-semibold text-amber-700 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Demo data — Neo4j offline
            </div>
          )}
        </div>

        {/* Legend Panel (Bottom-left) */}
        <div className="absolute bottom-4 left-4 z-10">
          <Legend />
        </div>

        {/* Main Canvas SVG visualization */}
        <KnowledgeGraphCanvas
          nodes={nodes}
          links={links}
          selectedNodeId={selectedNodeId}
          onSelectNode={handleSelectNode}
          activeFilters={activeFilters}
          onUpdateNodeCoordinates={handleUpdateNodeCoordinates}
        />
      </div>

      {/* 2. Side Panel Node Inspector (Right) */}
      {isDetailsOpen && (
        <div className="w-full lg:w-80 h-full bg-white border-l border-slate-200 shadow-xl overflow-y-auto shrink-0 z-20">
          <NodeDetails
            nodeId={selectedNodeId}
            details={selectedNodeDetails}
            onClose={() => setIsDetailsOpen(false)}
          />
        </div>
      )}

    </div>
  );
}

export default KnowledgeGraphPage;
