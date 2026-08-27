import React, { useState } from 'react';
import { Share2, Phone, Home, Building2, User, AlertOctagon, Info } from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface IdentityNetworkTabProps {
  data: CompleteScreeningData['identityGraph'];
}

export const IdentityNetworkTab: React.FC<IdentityNetworkTabProps> = ({ data }) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Pre-calculated node coordinates for crisp SVG layout
  // 1: Subject (Center-Left: 180, 160)
  // 2: Phone (Center: 360, 100)
  // 3: Identity B (Top-Right: 560, 80)
  // 4: Address (Center-Bottom: 360, 240)
  // 5: Identity C (Bottom-Right: 560, 240)
  // 6: Shell Company (Far-Right: 720, 140)

  const nodePositions: Record<string, { x: number; y: number }> = {
    '1': { x: 140, y: 160 },
    '2': { x: 320, y: 90 },
    '3': { x: 520, y: 70 },
    '4': { x: 320, y: 240 },
    '5': { x: 520, y: 250 },
    '6': { x: 680, y: 140 },
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'PHONE':
        return <Phone className="w-3.5 h-3.5" />;
      case 'ADDRESS':
        return <Home className="w-3.5 h-3.5" />;
      case 'COMPANY':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'IDENTITY':
      default:
        return <User className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Identity Knowledge Graph & Syndicate Link Analysis
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Multi-hop relational entity resolution discovering shared infrastructure & shell profiles
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded bg-rose-100 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-700/80 text-rose-800 dark:text-rose-300 text-xs font-bold uppercase tracking-wider">
          Syndicate Cluster Identified
        </span>
      </div>

      {/* SVG Node Graph Canvas */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-950 p-4 relative overflow-hidden shadow-inner">
        <div className="flex items-center justify-between text-xs text-slate-300 dark:text-slate-400 mb-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-100 dark:text-slate-200">Relational Graph Diagram</span>
            <span className="text-slate-400 dark:text-slate-500 font-mono">(Hover node for details)</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1 text-slate-300 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Flagged Entity
            </span>
            <span className="flex items-center gap-1 text-slate-300 dark:text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Standard Node
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="min-w-[760px] h-[320px] relative">
            <svg className="w-full h-full" viewBox="0 0 780 320">
              {/* Defs for gradients/markers */}
              <defs>
                <marker
                  id="arrow-suspicious"
                  viewBox="0 0 10 10"
                  refX="22"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                </marker>
                <marker
                  id="arrow-normal"
                  viewBox="0 0 10 10"
                  refX="22"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
                </marker>
              </defs>

              {/* Links */}
              {data.links.map((link, idx) => {
                const s = nodePositions[link.source];
                const t = nodePositions[link.target];
                if (!s || !t) return null;

                const midX = (s.x + t.x) / 2;
                const midY = (s.y + t.y) / 2 - 8;

                return (
                  <g key={idx}>
                    <line
                      x1={s.x}
                      y1={s.y}
                      x2={t.x}
                      y2={t.y}
                      stroke={link.isSuspicious ? '#ef4444' : '#475569'}
                      strokeWidth={link.isSuspicious ? '2.5' : '1.5'}
                      strokeDasharray={link.isSuspicious ? '4 2' : 'none'}
                      markerEnd={link.isSuspicious ? 'url(#arrow-suspicious)' : 'url(#arrow-normal)'}
                    />
                    <rect
                      x={midX - 50}
                      y={midY - 9}
                      width="100"
                      height="16"
                      rx="4"
                      fill="#0f172a"
                      stroke={link.isSuspicious ? '#b91c1c' : '#334155'}
                      strokeWidth="1"
                    />
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      fill={link.isSuspicious ? '#fca5a5' : '#94a3b8'}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {link.label}
                    </text>
                  </g>
                );
              })}

              {/* Nodes */}
              {data.nodes.map((node) => {
                const pos = nodePositions[node.id];
                if (!pos) return null;
                const isHovered = hoveredNode === node.id;

                const isFlagged = node.isFlagged;
                const isPrimary = node.isPrimary;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Outer Glow on hover or primary */}
                    <circle
                      r={isPrimary ? 26 : 20}
                      fill={
                        isFlagged
                          ? isPrimary
                            ? '#991b1b'
                            : '#7f1d1d'
                          : '#1e293b'
                      }
                      stroke={
                        isFlagged
                          ? '#ef4444'
                          : '#3b82f6'
                      }
                      strokeWidth={isHovered ? '3' : '2'}
                      className="transition-all"
                    />

                    {/* Inner Center Circle */}
                    <circle
                      r={isPrimary ? 18 : 14}
                      fill={isFlagged ? '#ef4444' : '#3b82f6'}
                      opacity={0.3}
                    />

                    {/* Label below node */}
                    <text
                      y={isPrimary ? 38 : 32}
                      textAnchor="middle"
                      fill={isFlagged ? '#fca5a5' : '#e2e8f0'}
                      fontSize={isPrimary ? '11' : '10'}
                      fontWeight={isPrimary ? 'bold' : '600'}
                      fontFamily="sans-serif"
                    >
                      {node.label}
                    </text>

                    {/* Subtext */}
                    <text
                      y={isPrimary ? 50 : 44}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      {node.type}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Suspicious Relationships Breakdown */}
      <div className="space-y-3">
        <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          Flagged Relationship Findings
        </h5>

        <div className="space-y-2">
          {data.suspiciousFindings.map((finding, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/60 flex items-start gap-3"
            >
              <div className="p-1 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-300 mt-0.5 shrink-0 font-mono text-xs font-bold">
                0{idx + 1}
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">{finding}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
