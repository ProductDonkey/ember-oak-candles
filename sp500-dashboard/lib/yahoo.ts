// Server-only data layer. Fetches ~2 years of daily closing prices for a
// symbol from Yahoo Finance's public chart API, with retry/backoff and a
// 24h Next.js data-cache (so the dashboard auto-refreshes once a day).
// Imported only by the server page, so it never reaches the client bundle.

const DAY = 60 * 60 * 24;

export interface RawSeries {
  symbol: string;
  currency: string;
  /** Unix seconds, ascending. */
  timestamps: number[];
  /** Closing prices aligned with `timestamps`. */
  closes: number[];
}

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Fetch one symbol's 2y daily series. Returns null if it ultimately fails. */
export async function fetchSeries(symbol: string): Promise<RawSeries | null> {
  const url =
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}` +
    `?range=2y&interval=1d`;

  // Kept low: there's a bundled snapshot fallback, so a slow symbol should
  // give up quickly rather than stall the whole page render.
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA, Accept: "application/json" },
        // Cache each symbol for a day; this is what makes the dashboard
        // refresh daily without re-hitting Yahoo on every request.
        next: { revalidate: DAY },
      });

      if (res.status === 429 || res.status >= 500) {
        // Rate limited / transient: back off and retry.
        if (attempt < maxAttempts) {
          await sleep(400 * attempt + Math.floor(Math.random() * 300));
          continue;
        }
        return null;
      }
      if (!res.ok) return null;

      const json = await res.json();
      const result = json?.chart?.result?.[0];
      if (!result) return null;

      const meta = result.meta ?? {};
      const timestamps: number[] = result.timestamp ?? [];
      const rawCloses: (number | null)[] =
        result.indicators?.quote?.[0]?.close ?? [];

      // Yahoo occasionally returns null gaps; drop those points.
      const ts: number[] = [];
      const closes: number[] = [];
      for (let i = 0; i < timestamps.length; i++) {
        const c = rawCloses[i];
        if (typeof c === "number" && Number.isFinite(c)) {
          ts.push(timestamps[i]);
          closes.push(c);
        }
      }
      if (closes.length < 2) return null;

      return {
        symbol,
        currency: meta.currency ?? "USD",
        timestamps: ts,
        closes,
      };
    } catch {
      if (attempt < maxAttempts) {
        await sleep(400 * attempt);
        continue;
      }
      return null;
    }
  }
  return null;
}

/**
 * Run `task` over `items` with a bounded number of concurrent workers, so we
 * don't fire 100 simultaneous requests at Yahoo (which triggers rate limits).
 */
export async function mapPool<T, R>(
  items: T[],
  limit: number,
  task: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await task(items[i], i);
    }
  });
  await Promise.all(workers);
  return results;
}
