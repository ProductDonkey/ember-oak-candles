// Snapshot fetcher (re-runnable / resumable).
// Pulls ~2y of daily closes for every company in lib/companies.ts and writes a
// bundled fallback to data/snapshot.json.
//
// Yahoo hard-rate-limits direct requests from some IPs, so this routes through
// the r.jina.ai reader proxy (which fetches server-side and returns the raw
// JSON). Resumes from whatever is already cached and saves after every symbol,
// so it can be re-run to fill gaps:  node scripts/fetch-snapshot.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const OUT = join(root, "data/snapshot.json");

const src = readFileSync(join(root, "lib/companies.ts"), "utf8");
const companies = [
  ...src.matchAll(/"ticker":\s*"([^"]+)",\s*"yahoo":\s*"([^"]+)"/g),
].map((m) => ({ ticker: m[1], yahoo: m[2] }));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function downsample(closes, max = 120) {
  if (closes.length <= max) return closes;
  const step = (closes.length - 1) / (max - 1);
  const out = [];
  for (let i = 0; i < max; i++) out.push(closes[Math.round(i * step)]);
  return out;
}

let series = {};
if (existsSync(OUT)) {
  try {
    series = JSON.parse(readFileSync(OUT, "utf8")).series ?? {};
  } catch {}
}

function save() {
  mkdirSync(join(root, "data"), { recursive: true });
  writeFileSync(
    OUT,
    JSON.stringify({
      generatedAt: new Date().toISOString().slice(0, 10),
      count: Object.keys(series).length,
      series,
    }),
  );
}

async function fetchViaJina(yahoo) {
  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    yahoo,
  )}?range=2y&interval=1d`;
  const res = await fetch(`https://r.jina.ai/${target}`, {
    headers: { "X-Return-Format": "text", Accept: "application/json" },
  });
  return res;
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    const i = text.indexOf("{");
    if (i < 0) return null;
    try {
      return JSON.parse(text.slice(i));
    } catch {
      return null;
    }
  }
}

function parse(text) {
  let json = safeParse(text);
  if (!json) return null;
  // r.jina.ai sometimes wraps the body: { code, data: { text: "<json>" } }
  if (json.data && typeof json.data.text === "string") {
    json = safeParse(json.data.text);
    if (!json) return null;
  }
  const r = json?.chart?.result?.[0];
  if (!r) return null;
  const ts = r.timestamp ?? [];
  const raw = r.indicators?.quote?.[0]?.close ?? [];
  const closes = [];
  for (let i = 0; i < ts.length; i++) {
    const c = raw[i];
    if (typeof c === "number" && Number.isFinite(c)) closes.push(c);
  }
  if (closes.length < 2) return null;
  const first = closes[0];
  const last = closes[closes.length - 1];
  return {
    points: downsample(closes),
    lastPrice: last,
    changePct: ((last - first) / first) * 100,
    currency: r.meta?.currency ?? "USD",
  };
}

const DEADLINE = Date.now() + 22 * 60 * 1000;
const SPACING = 3500;
const missing = [];

const pending = companies.filter((c) => !series[c.ticker]);
console.log(`${companies.length} total, ${pending.length} to fetch, ${Object.keys(series).length} cached`);

for (const c of pending) {
  let done = false;
  for (let attempt = 1; attempt <= 6 && !done; attempt++) {
    if (Date.now() > DEADLINE) {
      console.log("Deadline reached, stopping.");
      missing.push(c.ticker);
      done = true;
      break;
    }
    try {
      const res = await fetchViaJina(c.yahoo);
      if (res.ok) {
        const data = parse(await res.text());
        if (data) {
          series[c.ticker] = data;
          save();
          console.log(`ok ${c.ticker} ${data.changePct.toFixed(1)}%  (${Object.keys(series).length}/${companies.length})`);
          await sleep(SPACING);
          done = true;
          break;
        }
        console.log(`no-data ${c.ticker}, retry ${attempt}`);
      } else {
        console.log(`HTTP ${res.status} ${c.ticker}, retry ${attempt}`);
      }
    } catch (e) {
      console.log(`err ${c.ticker} ${e.message}, retry ${attempt}`);
    }
    await sleep(3000 * attempt + 1000);
  }
  if (!done) {
    missing.push(c.ticker);
    console.log(`give up ${c.ticker}`);
  }
}

save();
console.log(
  `\nDone. ${Object.keys(series).length}/${companies.length} cached.` +
    (missing.length ? ` Missing: ${missing.join(",")}` : ""),
);
