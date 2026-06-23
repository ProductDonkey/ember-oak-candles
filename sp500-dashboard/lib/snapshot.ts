// Bundled fallback: real 2-year data captured by scripts/fetch-snapshot.mjs.
// Guarantees the dashboard always renders real prices even when Yahoo throttles
// the live request. Regenerate with: node scripts/fetch-snapshot.mjs
import snapshot from "@/data/snapshot.json";

export interface SnapEntry {
  points: number[];
  lastPrice: number;
  changePct: number;
  currency: string;
}

export const SNAPSHOT = snapshot as {
  generatedAt: string;
  count: number;
  series: Record<string, SnapEntry>;
};
