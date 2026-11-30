"use client";

import React from "react";
import type { FiguralCellSpec, FiguralElement, FiguralSpec } from "@/types/figural";

function resolveFiguralColor(raw?: string): string {
  if (!raw) return "currentColor";
  const norm = raw.trim().toLowerCase();
  if (
    norm === "#1e293b" ||
    norm === "#0f172a" ||
    norm === "#334155" ||
    norm === "#000000" ||
    norm === "#000" ||
    norm === "black"
  ) {
    return "currentColor";
  }
  if (norm === "#0f766e") return "var(--figural-teal)";
  if (norm === "#2563eb") return "var(--figural-blue)";
  if (norm === "#dc2626") return "var(--figural-red)";
  return raw;
}

function renderShape(el: FiguralElement, idx: number, patternId: string) {
  const x = el.x ?? 50;
  const y = el.y ?? 50;
  const scale = el.scale ?? 0.75;
  const rot = el.rotation ?? 0;
  const stroke = resolveFiguralColor(el.color);
  const fillType = el.fill ?? "solid";

  let fill = "none";
  if (fillType === "solid") fill = stroke;
  else if (fillType === "striped") fill = `url(#${patternId})`;
  else if (fillType === "half") fill = `url(#${patternId}-half)`;

  const transform = `translate(${x} ${y}) rotate(${rot}) scale(${scale})`;

  let node: React.ReactNode = null;
  switch (el.shape) {
    case "circle":
      node = <circle cx={0} cy={0} r={28} fill={fill} stroke={stroke} strokeWidth={4} />;
      break;
    case "square":
      node = <rect x={-26} y={-26} width={52} height={52} rx={4} fill={fill} stroke={stroke} strokeWidth={4} />;
      break;
    case "triangle":
      node = <polygon points="0,-30 28,24 -28,24" fill={fill} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />;
      break;
    case "diamond":
      node = <polygon points="0,-32 26,0 0,32 -26,0" fill={fill} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />;
      break;
    case "hexagon":
      node = (
        <polygon
          points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
          fill={fill}
          stroke={stroke}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      );
      break;
    case "star":
      node = (
        <polygon
          points="0,-30 8,-10 29,-10 12,4 18,26 0,13 -18,26 -12,4 -29,-10 -8,-10"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      );
      break;
    case "arrow":
      node = (
        <polygon
          points="0,-30 22,-4 10,-4 10,28 -10,28 -10,-4 -22,-4"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      );
      break;
    case "cross":
      node = (
        <path
          d="M-10,-28 H10 V-10 H28 V10 H10 V28 H-10 V10 H-28 V-10 H-10 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      );
      break;
    case "line":
      node = <line x1={-28} y1={0} x2={28} y2={0} stroke={stroke} strokeWidth={6} strokeLinecap="round" />;
      break;
    case "dot":
      node = <circle cx={0} cy={0} r={10} fill={stroke} stroke={stroke} strokeWidth={2} />;
      break;
  }

  const satellites: React.ReactNode[] = [];
  if (el.count && el.count > 0) {
    for (let i = 0; i < el.count; i++) {
      const angle = (i * 360) / el.count - 90;
      const rad = (angle * Math.PI) / 180;
      const sx = Math.cos(rad) * 38;
      const sy = Math.sin(rad) * 38;
      satellites.push(<circle key={i} cx={sx} cy={sy} r={4.5} fill={stroke} />);
    }
  }

  return (
    <g key={idx} transform={transform}>
      {node}
      {satellites}
    </g>
  );
}

export function FiguralCellSvg({
  cell,
  size = 68,
  className = "",
}: {
  cell: FiguralCellSpec;
  size?: number;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl border ${
        cell.isBlank
          ? "border-dashed border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
          : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text)]"
      } ${className}`}
      style={{ width: size, height: size }}
    >
      {cell.isBlank ? (
        <span className="text-xl font-bold">?</span>
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full p-1.5">
          <defs>
            <pattern id={`p-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="3" />
            </pattern>
            <linearGradient id={`p-${uid}-half`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {cell.elements.map((el, i) => renderShape(el, i, `p-${uid}`))}
        </svg>
      )}
    </div>
  );
}

export function FiguralRenderer({
  spec,
  compact = false,
}: {
  spec: FiguralSpec;
  compact?: boolean;
}) {
  const cellSize = compact ? 54 : spec.kind === "matriks" ? 64 : 62;

  if (spec.kind === "matriks") {
    return (
      <div className="flex flex-col items-center gap-2 my-2">
        <div className="grid grid-cols-3 gap-1.5 p-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
          {spec.cells.slice(0, 9).map((cell, idx) => (
            <FiguralCellSvg key={idx} cell={cell} size={cellSize} />
          ))}
        </div>
        {spec.caption && <p className="text-xs text-[var(--text-muted)] text-center">{spec.caption}</p>}
      </div>
    );
  }

  if (spec.kind === "analogi") {
    return (
      <div className="flex flex-col items-center gap-2 my-2">
        <div className="flex items-center justify-center gap-1.5 flex-wrap p-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
          {spec.cells[0] && <FiguralCellSvg cell={spec.cells[0]} size={cellSize} />}
          <span className="text-sm font-bold text-[var(--accent)]">→</span>
          {spec.cells[1] && <FiguralCellSvg cell={spec.cells[1]} size={cellSize} />}
          <span className="text-sm font-bold text-[var(--text-muted)] px-1">::</span>
          {spec.cells[2] && <FiguralCellSvg cell={spec.cells[2]} size={cellSize} />}
          <span className="text-sm font-bold text-[var(--accent)]">→</span>
          {spec.cells[3] && <FiguralCellSvg cell={spec.cells[3]} size={cellSize} />}
        </div>
        {spec.caption && <p className="text-xs text-[var(--text-muted)] text-center">{spec.caption}</p>}
      </div>
    );
  }

  // Serial
  return (
    <div className="flex flex-col items-center gap-2 my-2">
      <div className="flex items-center justify-center gap-1.5 flex-wrap p-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
        {spec.cells.map((cell, idx) => (
          <React.Fragment key={idx}>
            <FiguralCellSvg cell={cell} size={cellSize} />
            {idx < spec.cells.length - 1 && (
              <span className="text-xs text-[var(--text-muted)] font-bold">›</span>
            )}
          </React.Fragment>
        ))}
      </div>
      {spec.caption && <p className="text-xs text-[var(--text-muted)] text-center">{spec.caption}</p>}
    </div>
  );
}
