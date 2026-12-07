import React, { useEffect, useRef, useState } from 'react';

const NODES = [
  { id: 'lead', x: 30, label: '01 Lead', sub: 'QR / Web Form' },
  { id: 'validate', x: 220, label: '02 Validate', sub: 'Apps Script' },
  { id: 'crm', x: 410, label: '03 CRM Sheet', sub: 'Auto-Synced' },
  { id: 'invoice', x: 600, label: '04 Plan & Fee', sub: '1-Tap Renewal' },
  { id: 'notify', x: 790, label: '05 Notify', sub: 'Telegram · WA' },
];

export default function WorkflowDiagram({ compact = false }) {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`workflow-diagram ${compact ? 'workflow-diagram--compact' : ''} ${
        inView ? '' : 'is-paused'
      }`}
    >
      <svg
        className="workflow-diagram__svg"
        viewBox="0 0 960 180"
        role="img"
        aria-label="Automated business workflow diagram: Lead to Validate to CRM Sheet to Plan and Fee to Telegram and WhatsApp Notify"
      >
        <defs>
          <filter id="pulse-glow" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base connecting lines */}
        {NODES.slice(0, -1).map((node, idx) => {
          const x1 = node.x + 140;
          const x2 = NODES[idx + 1].x;
          return (
            <g key={node.id}>
              <line
                x1={x1}
                y1={90}
                x2={x2}
                y2={90}
                className="workflow-line"
              />
              <line
                x1={x1}
                y1={90}
                x2={x2}
                y2={90}
                className="workflow-pulse"
                style={{ '--pulse-delay': `${idx * 280}ms` }}
                filter="url(#pulse-glow)"
              />
            </g>
          );
        })}

        {/* Return feedback arc from Notify back to CRM Sheet */}
        <path
          d="M 860 132 L 860 162 L 480 162 L 480 132"
          fill="none"
          className="workflow-line workflow-line--return"
        />
        <path
          d="M 860 132 L 860 162 L 480 162 L 480 132"
          fill="none"
          className="workflow-pulse workflow-pulse--return"
          filter="url(#pulse-glow)"
        />

        {/* Nodes */}
        {NODES.map((node, idx) => (
          <g key={node.id} className="workflow-node">
            <rect
              x={node.x}
              y={48}
              width={140}
              height={84}
              className="workflow-node__box"
            />
            <rect
              x={node.x}
              y={48}
              width={140}
              height={2}
              className={`workflow-node__bar ${
                idx === 0 || idx === 4 ? 'workflow-node__bar--accent' : ''
              }`}
            />
            <text x={node.x + 14} y={82} className="workflow-node__title">
              {node.label}
            </text>
            <text x={node.x + 14} y={108} className="workflow-node__sub">
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
