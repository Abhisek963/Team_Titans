import React, { useState, useRef, useMemo } from 'react';
import { GraphNode, GraphLink, NodeType } from '../../../types';
import Node from '../Node';

// Static helper to resolve colors based on NodeType
const getNodeStyles = (type: NodeType) => {
  switch (type) {
    case 'project': return { bg: '#eff6ff', stroke: '#0066fe', label: 'P' };
    case 'person': return { bg: '#f4f4f5', stroke: '#a1a1aa', label: 'U' };
    case 'repo': return { bg: '#fffbeb', stroke: '#f59e0b', label: 'R' };
    case 'doc': return { bg: '#ecfeff', stroke: '#06b6d4', label: 'D' };
    case 'decision': return { bg: '#fff1f2', stroke: '#f43f5e', label: 'A' };
  }
};

// 1. Memoized SVG Link Component
interface GraphLinkItemProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  style?: 'solid' | 'dashed';
}

const GraphLinkItem = React.memo(({
  x1,
  y1,
  x2,
  y2,
  isHighlighted,
  isDimmed,
  style
}: GraphLinkItemProps) => {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={isHighlighted ? '#0066fe' : '#e5e7eb'}
      strokeWidth={isHighlighted ? 2.2 : 1.5}
      strokeDasharray={style === 'dashed' ? '4,4' : '0'}
      opacity={isDimmed ? 0.2 : 1}
      className="transition-all duration-200"
    />
  );
}, (prev, next) => {
  return (
    prev.x1 === next.x1 &&
    prev.y1 === next.y1 &&
    prev.x2 === next.x2 &&
    prev.y2 === next.y2 &&
    prev.isHighlighted === next.isHighlighted &&
    prev.isDimmed === next.isDimmed &&
    prev.style === next.style
  );
});

interface KnowledgeGraphProps {
  nodes: GraphNode[];
  links: GraphLink[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  activeFilters: Record<NodeType, boolean>;
  onUpdateNodeCoordinates: (id: string, x: number, y: number) => void;
}

export function KnowledgeGraph({
  nodes,
  links,
  selectedNodeId,
  onSelectNode,
  activeFilters,
  onUpdateNodeCoordinates
}: KnowledgeGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Pan and Zoom states
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  
  // Dragging node states
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Hover states for link highlighting
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // SVG dimensions
  const width = 800;
  const height = 600;

  // Handle canvas panning events
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as SVGElement;
    if (target.tagName === 'svg' || target.id === 'canvas-bg' || target.id === 'grid-overlay') {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
      return;
    }

    if (draggedNodeId && svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - pan.x) / zoom;
      const mouseY = (e.clientY - rect.top - pan.y) / zoom;
      
      const newX = Math.max(20, Math.min(width - 20, mouseX - dragOffset.x));
      const newY = Math.max(20, Math.min(height - 20, mouseY - dragOffset.y));
      
      onUpdateNodeCoordinates(draggedNodeId, newX, newY);
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsPanning(false);
    setDraggedNodeId(null);
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    let newZoom = zoom;

    if (e.deltaY < 0) {
      newZoom = Math.min(2.5, zoom * zoomFactor);
    } else {
      newZoom = Math.max(0.4, zoom / zoomFactor);
    }
    
    setZoom(newZoom);
  };

  const handleNodeMouseDown = (e: React.MouseEvent<SVGGElement>, node: GraphNode) => {
    e.stopPropagation();
    onSelectNode(node.id);
    
    if (svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - pan.x) / zoom;
      const mouseY = (e.clientY - rect.top - pan.y) / zoom;
      
      setDraggedNodeId(node.id);
      setDragOffset({
        x: mouseX - node.x,
        y: mouseY - node.y
      });
    }
  };

  // Determine dimmer conditions
  const activeFocusId = hoveredNodeId || selectedNodeId;

  // Memoize link list checks to avoid recalc
  const activeLinks = useMemo(() => {
    return links.map(link => {
      const startNode = nodes.find(n => n.id === link.source);
      const endNode = nodes.find(n => n.id === link.target);
      
      if (!startNode || !endNode) return null;
      if (!activeFilters[startNode.type] || !activeFilters[endNode.type]) return null;

      const isHighlighted = activeFocusId ? (link.source === activeFocusId || link.target === activeFocusId) : false;
      const isDimmed = !!activeFocusId && !isHighlighted;

      return {
        key: `${link.source}-${link.target}`,
        x1: startNode.x,
        y1: startNode.y,
        x2: endNode.x,
        y2: endNode.y,
        isHighlighted,
        isDimmed,
        style: link.style
      };
    }).filter(Boolean);
  }, [links, nodes, activeFilters, activeFocusId]);

  return (
    <div className="relative w-full h-full bg-[#f9fafb] border border-[#e5e7eb] rounded-2xl overflow-hidden shadow-inner flex flex-col justify-between select-none">
      
      {/* Zoom overlay controls */}
      <div className="absolute bottom-4 left-4 z-10 flex flex-col bg-white border border-[#e5e7eb] rounded-lg shadow-sm">
        <button
          onClick={() => setZoom(prev => Math.min(2.5, prev * 1.2))}
          className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:text-gray-800 border-b border-[#e5e7eb] hover:bg-gray-50 text-sm select-none"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={() => setZoom(prev => Math.max(0.4, prev / 1.2))}
          className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:text-gray-800 border-b border-[#e5e7eb] hover:bg-gray-50 text-sm select-none"
          title="Zoom Out"
        >
          −
        </button>
        <button
          onClick={() => {
            setPan({ x: 0, y: 0 });
            setZoom(1);
          }}
          className="w-8 h-8 flex items-center justify-center text-xs font-semibold text-gray-400 hover:text-gray-600 hover:bg-gray-50 select-none"
          title="Reset Zoom"
        >
          Rst
        </button>
      </div>

      {svgRef && (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onWheel={handleWheel}
          className="w-full h-full cursor-grab active:cursor-grabbing select-none outline-none"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth="1.5" />
            </pattern>
          </defs>
          
          <rect id="canvas-bg" width="100%" height="100%" fill="white" />
          <rect id="grid-overlay" width="100%" height="100%" fill="url(#grid)" />

          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`} className="transition-transform duration-75">
            {/* 1. Connection lines */}
            {activeLinks.map(link => {
              if (!link) return null;
              return (
                <GraphLinkItem
                  key={link.key}
                  x1={link.x1}
                  y1={link.y1}
                  x2={link.x2}
                  y2={link.y2}
                  isHighlighted={link.isHighlighted}
                  isDimmed={link.isDimmed}
                  style={link.style}
                />
              );
            })}

            {/* 2. Nodes */}
            {nodes.map((node) => {
              if (!activeFilters[node.type]) return null;

              const isSelected = selectedNodeId === node.id;
              
              // Dimming condition logic
              let isDimmed = false;
              if (activeFocusId) {
                if (node.id !== activeFocusId) {
                  const isConnected = links.some(
                    l => (l.source === activeFocusId && l.target === node.id) ||
                         (l.target === activeFocusId && l.source === node.id)
                  );
                  isDimmed = !isConnected;
                }
              }

              return (
                <Node
                  key={node.id}
                  node={node}
                  isSelected={isSelected}
                  isDimmed={isDimmed}
                  style={getNodeStyles(node.type)}
                  onMouseDown={(e) => handleNodeMouseDown(e, node)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onSelect={() => onSelectNode(node.id)}
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* Floating Viewport Minimap */}
      <div className="absolute bottom-4 right-4 bg-white border border-[#e5e7eb] rounded-xl p-2 shadow-md w-28 h-28 pointer-events-none select-none overflow-hidden flex flex-col justify-between z-10">
        <div className="relative w-full h-20 bg-slate-50 border border-slate-100 rounded overflow-hidden">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full opacity-60">
            {nodes.map(node => {
              if (!activeFilters[node.type]) return null;
              const style = getNodeStyles(node.type);
              return (
                <circle
                  key={node.id}
                  cx={node.x}
                  cy={node.y}
                  r={22}
                  fill={style?.bg || '#ccc'}
                  stroke={style?.stroke || '#888'}
                  strokeWidth={4}
                />
              );
            })}
          </svg>
          
          <div
            className="absolute border border-[#0066fe] bg-[#0066fe]/5 rounded"
            style={{
              left: `${Math.max(10, Math.min(60, 40 - (pan.x / 15)))}%`,
              top: `${Math.max(10, Math.min(60, 40 - (pan.y / 15)))}%`,
              width: `${Math.max(30, Math.min(70, 70 / zoom))}%`,
              height: `${Math.max(30, Math.min(70, 70 / zoom))}%`,
            }}
          />
        </div>
        
        <span className="text-[7.5px] font-bold text-gray-400 tracking-wider uppercase pl-0.5 leading-none">
          VIEWPORT
        </span>
      </div>
    </div>
  );
}

export default KnowledgeGraph;
