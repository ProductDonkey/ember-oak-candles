import { COMPANIES } from "@/lib/companies";
import { fetchSeries, mapPool } from "@/lib/yahoo";
import { SNAPSHOT } from "@/lib/snapshot";
import { ChartData } from "@/lib/types";
import Dashboard from "@/components/Dashboard";

// Re-generate the page (and re-fetch prices) at most once a day.
export const revalidate = 86400;
// Allow the background regeneration enough time to attempt all live fetches.
export const maxDuration = 60;

/** Reduce a long daily series to ~120 evenly-spaced points for the chart. */
function downsample(closes: number[], max = 120): number[] {
  if (closes.length <= max) return closes;
  const step = (closes.length - 1) / (max - 1);
  const out: number[] = [];
  for (let i = 0; i < max; i++) out.push(closes[Math.round(i * step)]);
  return out;
}

export default async function Page() {
  // Best-effort live refresh; falls back to the bundled snapshot per-symbol
  // whenever Yahoo throttles or fails.
  const live = await mapPool(COMPANIES, 6, (c) => fetchSeries(c.yahoo));

  const charts: ChartData[] = COMPANIES.map((c, i) => {
    const base = {
      rank: c.rank,
      name: c.name,
      ticker: c.ticker,
      weight: c.weight,
    };

    const s = live[i];
    if (s) {
      const first = s.closes[0];
      const last = s.closes[s.closes.length - 1];
      return {
        ...base,
        points: downsample(s.closes),
        lastPrice: last,
        changePct: ((last - first) / first) * 100,
        currency: s.currency,
        ok: true,
      };
    }

    const snap = SNAPSHOT.series[c.ticker];
    if (snap) {
      return {
        ...base,
        points: snap.points,
        lastPrice: snap.lastPrice,
        changePct: snap.changePct,
        currency: snap.currency,
        ok: true,
      };
    }

    return {
      ...base,
      points: [],
      lastPrice: 0,
      changePct: 0,
      currency: "USD",
      ok: false,
    };
  });

  return <Dashboard charts={charts} updatedAt={new Date().toISOString()} />;
}
