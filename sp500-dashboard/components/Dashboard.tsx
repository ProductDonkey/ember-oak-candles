"use client";

import { useMemo, useState } from "react";
import { ChartData } from "@/lib/types";
import { formatPrice, formatPct } from "@/lib/format";
import Sparkline from "./Sparkline";

type SortKey = "weight" | "best" | "worst" | "ticker";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "weight", label: "Index weight" },
  { key: "best", label: "Best 2Y performance" },
  { key: "worst", label: "Worst 2Y performance" },
  { key: "ticker", label: "Ticker A–Z" },
];

export default function Dashboard({
  charts,
  updatedAt,
}: {
  charts: ChartData[];
  updatedAt: string;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("weight");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? charts.filter(
          (c) =>
            c.ticker.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q),
        )
      : charts;
    const sorted = [...filtered];
    sorted.sort((a, b) => {
      switch (sort) {
        case "best":
          return b.changePct - a.changePct;
        case "worst":
          return a.changePct - b.changePct;
        case "ticker":
          return a.ticker.localeCompare(b.ticker);
        default:
          return a.rank - b.rank;
      }
    });
    return sorted;
  }, [charts, query, sort]);

  const stats = useMemo(() => {
    const ok = charts.filter((c) => c.ok);
    const up = ok.filter((c) => c.changePct >= 0).length;
    const avg = ok.length
      ? ok.reduce((s, c) => s + c.changePct, 0) / ok.length
      : 0;
    const best = ok.reduce<ChartData | null>(
      (m, c) => (!m || c.changePct > m.changePct ? c : m),
      null,
    );
    const worst = ok.reduce<ChartData | null>(
      (m, c) => (!m || c.changePct < m.changePct ? c : m),
      null,
    );
    return { total: ok.length, up, down: ok.length - up, avg, best, worst };
  }, [charts]);

  const updatedLabel = new Date(updatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                S&amp;P 500 — Top 100
              </h1>
              <p className="mt-0.5 text-sm text-slate-400">
                2-year price trend for each company, ranked by index weight ·
                as of {updatedLabel}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ticker or name…"
                className="w-44 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm placeholder:text-slate-500 focus:border-slate-500 focus:outline-none sm:w-56"
              />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm focus:border-slate-500 focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary stats */}
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-400">
            <Stat label="Companies" value={`${stats.total}/100`} />
            <Stat label="Up over 2Y" value={`${stats.up}`} tone="up" />
            <Stat label="Down over 2Y" value={`${stats.down}`} tone="down" />
            <Stat
              label="Avg 2Y change"
              value={formatPct(stats.avg)}
              tone={stats.avg >= 0 ? "up" : "down"}
            />
            {stats.best && (
              <Stat
                label="Best"
                value={`${stats.best.ticker} ${formatPct(stats.best.changePct)}`}
                tone="up"
              />
            )}
            {stats.worst && (
              <Stat
                label="Worst"
                value={`${stats.worst.ticker} ${formatPct(stats.worst.changePct)}`}
                tone="down"
              />
            )}
          </div>
        </div>
      </header>

      {/* Grid */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((c) => (
            <Card key={c.ticker} c={c} />
          ))}
        </div>
        {visible.length === 0 && (
          <p className="py-16 text-center text-slate-500">
            No companies match “{query}”.
          </p>
        )}

        <footer className="mt-10 border-t border-slate-800 pt-4 text-xs text-slate-500">
          Constituents &amp; weights from{" "}
          <a
            className="underline hover:text-slate-300"
            href="https://www.slickcharts.com/sp500"
            target="_blank"
            rel="noreferrer"
          >
            slickcharts.com/sp500
          </a>
          . Price history from Yahoo Finance. Data refreshes daily and is for
          informational purposes only.
        </footer>
      </main>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "up" | "down";
}) {
  const color =
    tone === "up"
      ? "text-emerald-400"
      : tone === "down"
        ? "text-rose-400"
        : "text-slate-200";
  return (
    <span>
      <span className="text-slate-500">{label}: </span>
      <span className={`font-medium ${color}`}>{value}</span>
    </span>
  );
}

function Card({ c }: { c: ChartData }) {
  const positive = c.changePct >= 0;
  return (
    <div className="group rounded-xl border border-slate-800 bg-slate-900/50 p-3 transition hover:border-slate-600 hover:bg-slate-900">
      <div className="flex items-baseline gap-2">
        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
          #{c.rank}
        </span>
        <span className="font-mono text-sm font-bold text-slate-100">
          {c.ticker}
        </span>
        <span className="ml-auto text-[11px] text-slate-500">
          {c.weight.toFixed(2)}%
        </span>
      </div>
      <div className="mt-0.5 truncate text-xs text-slate-400" title={c.name}>
        {c.name}
      </div>

      <div className="mt-2">
        {c.ok ? (
          <Sparkline
            points={c.points}
            positive={positive}
            currency={c.currency}
            id={c.ticker}
          />
        ) : (
          <div className="flex h-16 items-center justify-center rounded border border-dashed border-slate-800 text-[11px] text-slate-600">
            data unavailable
          </div>
        )}
      </div>

      {c.ok && (
        <div className="mt-2 flex items-baseline justify-between">
          <span className="font-mono text-sm text-slate-100">
            {formatPrice(c.lastPrice, c.currency)}
          </span>
          <span
            className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
              positive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-rose-500/10 text-rose-400"
            }`}
          >
            {formatPct(c.changePct)}
          </span>
        </div>
      )}
    </div>
  );
}
