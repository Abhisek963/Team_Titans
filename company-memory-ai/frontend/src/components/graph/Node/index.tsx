import React from 'react';
import { GraphNode } from '../../../types';

interface NodeProps {
  node: GraphNode;
  isSelected: boolean;
  isDimmed: boolean;
  style: { bg: string; stroke: string; label: string } | undefined;
  onMouseDown: (e: React.MouseEvent<SVGGElement>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onSelect: () => void;
}

export const Node = React.memo(({
  node,
  isSelected,
  isDimmed,
  style,
  onMouseDown,
  onMouseEnter,
  onMouseLeave,
  onSelect
}: NodeProps) => {
  if (!style) return null;

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <g
      transform={`translate(${node.x}, ${node.y})`}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${node.label} (${node.type})`}
      aria-pressed={isSelected}
      className="outline-none focus-visible:ring-2 focus-visible:ring-[#0066fe] focus-visible:ring-offset-2 select-none group"
      style={{ opacity: isDimmed ? 0.35 : 1 }}
    >
      {/* Halo for selected node */}
      {isSelected && (
        <circle
          cx={0}
          cy={0}
          r={26}
          fill="none"
          stroke="#0066fe"
          strokeWidth="1.5"
          strokeDasharray="4,4"
          className="animate-[spin_10s_linear_infinite]"
        />
      )}

      {/* Main Outer node shape */}
      <circle
        cx={0}
        cy={0}
        r={18}
        fill={style.bg}
        stroke={isSelected ? '#0066fe' : style.stroke}
        strokeWidth={isSelected ? 2.5 : 2}
        className="transition-all duration-150 shadow-sm group-hover:scale-105 group-hover:shadow-md"
      />

      {/* Node Center Label Icon abbreviation */}
      <text
        x={0}
        y={4}
        textAnchor="middle"
        fill={isSelected ? '#0066fe' : '#3f3f46'}
        fontSize="11"
        fontWeight="700"
        className="pointer-events-none select-none font-sans"
      >
        {style.label}
      </text>

      {/* Tooltip Label Text beneath circle */}
      <g transform="translate(0, 32)">
        <rect
          x={-Math.max(40, node.label.length * 3.5)}
          y={-10}
          width={Math.max(80, node.label.length * 7)}
          height={16}
          rx={4}
          fill="white"
          fillOpacity={0.9}
          stroke="#f1f5f9"
          strokeWidth="1"
          className="shadow-sm"
        />
        <text
          textAnchor="middle"
          fill={isSelected ? '#0066fe' : '#18181b'}
          fontSize="9.5"
          fontWeight={isSelected ? '750' : '600'}
          className="font-sans leading-none pointer-events-none select-none"
        >
          {node.label}
        </text>
      </g>
    </g>
  );
}, (prev, next) => {
  return (
    prev.node.x === next.node.x &&
    prev.node.y === next.node.y &&
    prev.isSelected === next.isSelected &&
    prev.isDimmed === next.isDimmed &&
    prev.style?.bg === next.style?.bg &&
    prev.style?.stroke === next.style?.stroke &&
    prev.style?.label === next.style?.label
  );
});

export default Node;
