"use client";

import { useRef, useState } from "react";
import { formatPrice, formatPct } from "@/lib/format";

const W = 100;
const H = 100;
const PAD = 8; // vertical padding inside the viewBox

interface Props {
  points: number[];
  positive: boolean;
  currency: string;
  /** Unique suffix so each chart's gradient/clip ids don't collide. */
  id: string;
}

function buildPaths(points: number[]) {
  const n = points.length;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const x = (i: number) => (n === 1 ? 0 : (i / (n - 1)) * W);
  const y = (v: number) => H - PAD - ((v - min) / range) * (H - 2 * PAD);

  const coords = points.map((v, i) => [x(i), y(v)] as const);
  const line = coords
    .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(2)},${py.toFixed(2)}`)
    .join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;
  return { line, area, x, y };
}

export default function Sparkline({ points, positive, currency, id }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  if (!points.length) return null;
  const { line, area, x, y } = buildPaths(points);

  const stroke = positive ? "#34d399" : "#fb7185";
  const fillId = `grad-${id}`;

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setHover(Math.round(frac * (points.length - 1)));
  }

  const hp = hover != null ? points[hover] : null;
  const hx = hover != null ? x(hover) : 0;
  const hy = hp != null ? y(hp) : 0;
  const fromStart = hp != null ? ((hp - points[0]) / points[0]) * 100 : 0;

  return (
    <div className="relative">
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="h-16 w-full touch-none"
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#${fillId})`} stroke="none" />
        <path
          d={line}
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {hover != null && (
          <>
            <line
              x1={hx}
              y1="0"
              x2={hx}
              y2={H}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={hx} cy={hy} r="2.5" fill={stroke} vectorEffect="non-scaling-stroke" />
          </>
        )}
      </svg>

      {hover != null && hp != null && (
        <div
          className="pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900/95 px-2 py-1 text-[11px] shadow-lg"
          style={{
            left: `${hx}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="font-mono font-semibold text-slate-100">
            {formatPrice(hp, currency)}
          </div>
          <div className={fromStart >= 0 ? "text-emerald-400" : "text-rose-400"}>
            {formatPct(fromStart)} <span className="text-slate-500">vs 2y ago</span>
          </div>
        </div>
      )}
    </div>
  );
}
