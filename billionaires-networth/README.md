# Top 20 Billionaires — Net Worth Over Time

An interactive line chart of the **current top 20 billionaires**' estimated net
worth over time (Y axis = USD billions, X axis = time), traced back through
history from **2019** to today.

![Top 20 billionaires' net worth over time, 2019–2026](preview.png)

## What it shows

- The 20 wealthiest people in the **most recent** Forbes Real-Time Billionaires
  snapshot, with each person's net-worth history drawn as one line.
- Lines begin when a person first appears in the captured data; gaps indicate
  months for which no archived snapshot exists.
- Click a name in the legend to toggle it; hover to highlight. Quick presets for
  Top 5 / Top 10 / all.

## Data source & method

- **Source:** [Forbes Real-Time Billionaires](https://www.forbes.com/real-time-billionaires/),
  specifically its public JSON feed `forbes.com/forbesapi/person/rtb/0/position/true.json`.
- **History:** captured from monthly snapshots of that feed stored in the
  [Internet Archive Wayback Machine](https://web.archive.org/) (the only reliable
  way to get historical values — Forbes' live feed only returns *current* worth).
- **Field used:** `finalWorth` (estimated real-time net worth, in $millions),
  converted to $billions.
- **"Top 20":** the 20 highest `finalWorth` entries in the latest snapshot. Names
  are matched across snapshots with light normalization (e.g. "Bernard Arnault"
  and "Bernard Arnault & family" are treated as one person).

## Project layout

```
index.html            Self-contained page (data inlined) — what gets deployed
data.json             The chart dataset (also fetchable standalone)
index.template.html   Source template with a __DATA__ placeholder
scripts/generate.py   Aggregates cached snapshots -> data.json + index.html
update.sh             Pulls snapshots from the Wayback Machine, then rebuilds
vercel.json           Static hosting config (clean URLs + cache headers)
.cache/raw/*.json     Cached reduced snapshots (re-used across runs)
```

## Deploy to Vercel

The Vercel CLI is already installed. From this folder:

```bash
vercel login          # one time, authenticate the CLI
vercel deploy --prod  # deploy; answer the project-setup prompts (defaults are fine)
```

It's a pure static site — no build step. Vercel serves `index.html` at the root.

## Refresh the data later

```bash
./update.sh           # fetches any new monthly snapshots, rebuilds, then re-deploy
```

`update.sh` only downloads months it doesn't already have cached, so re-runs are
fast. Override the window with `FROM=YYYYMMDD TO=YYYYMMDD ./update.sh`.
