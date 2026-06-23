#!/usr/bin/env python3
"""Aggregate reduced Forbes snapshots and build the self-contained index.html.

Reads:   <project>/.cache/raw/*.json   (compact {date, people:[{n,w,r,s,i,c}]})
         <project>/index.template.html (contains the __DATA__ placeholder)
Writes:  <project>/data.json           (the chart dataset)
         <project>/index.html          (template with data injected inline)

Selects the top 20 from the most recent snapshot and traces each person's
net-worth history (USD billions) across every snapshot.
"""
import json, glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(ROOT, ".cache", "raw")
TEMPLATE = os.path.join(ROOT, "index.template.html")
DATA_OUT = os.path.join(ROOT, "data.json")
HTML_OUT = os.path.join(ROOT, "index.html")


def norm(name):
    n = name.strip().lower()
    n = re.sub(r"\s*&\s*family\b", "", n)
    n = re.sub(r"\s+", " ", n)
    return n


def best_by_norm(people):
    d = {}
    for p in people:
        if p.get("w") is None:
            continue
        k = norm(p["n"])
        if k not in d or p["w"] > d[k]["w"]:
            d[k] = p
    return d


def main():
    snaps = []
    for path in sorted(glob.glob(os.path.join(RAW_DIR, "*.json"))):
        try:
            with open(path) as f:
                obj = json.load(f)
        except Exception as e:
            print(f"skip {path}: {e}", file=sys.stderr)
            continue
        if obj.get("people"):
            snaps.append(obj)
    snaps.sort(key=lambda s: s["date"])
    if not snaps:
        sys.exit("No snapshots found in " + RAW_DIR)

    dates = [s["date"] for s in snaps]
    lookups = [(s["date"], best_by_norm(s["people"])) for s in snaps]
    latest = sorted([p for p in snaps[-1]["people"] if p.get("w") is not None],
                    key=lambda p: -p["w"])[:20]

    people_out = []
    for rank, lp in enumerate(latest, start=1):
        k = norm(lp["n"])
        series = [{"d": d, "w": round(lk[k]["w"] / 1000.0, 3)}
                  for d, lk in lookups if k in lk]
        people_out.append({
            "name": lp["n"], "source": lp.get("s"), "industry": lp.get("i"),
            "country": lp.get("c"), "latestRank": rank,
            "latestWorth": round(lp["w"] / 1000.0, 3),
            "firstSeen": series[0]["d"] if series else None,
            "points": len(series), "series": series,
        })

    out = {
        "generated": dates[-1],
        "source": "Forbes Real-Time Billionaires (forbes.com/real-time-billionaires) via the Internet Archive Wayback Machine",
        "unit": "USD billions",
        "snapshotCount": len(snaps),
        "dateRange": [dates[0], dates[-1]],
        "allDates": dates,
        "people": people_out,
    }

    with open(DATA_OUT, "w") as f:
        json.dump(out, f, separators=(",", ":"))
    with open(TEMPLATE) as f:
        html = f.read()
    if "__DATA__" not in html:
        sys.exit("placeholder __DATA__ not found in " + TEMPLATE)
    with open(HTML_OUT, "w") as f:
        f.write(html.replace("__DATA__", json.dumps(out, separators=(",", ":"))))

    print(f"{len(snaps)} snapshots ({dates[0]} -> {dates[-1]}); "
          f"wrote data.json + index.html")
    for p in people_out:
        print(f"  #{p['latestRank']:>2}  {p['name']:<28} ${p['latestWorth']:>7.1f}B  "
              f"{p['points']:>2} pts from {p['firstSeen']}")


if __name__ == "__main__":
    main()
