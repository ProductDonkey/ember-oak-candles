#!/bin/bash
# Fetch U.S. average wage (avg weekly earnings, total private) from FRED and
# write .cache/salary.json as an annualised (x52) monthly series since 2019.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$ROOT/.cache"
SERIES="CES0500000011"   # Average Weekly Earnings of All Employees, Total Private
START="${SALARY_START:-2019-08-01}"

echo "Fetching FRED $SERIES ..."
curl -s --max-time 60 "https://fred.stlouisfed.org/graph/fredgraph.csv?id=${SERIES}" -o "$ROOT/.cache/awe.csv"

python3 - "$ROOT/.cache/awe.csv" "$ROOT/.cache/salary.json" "$START" "$SERIES" <<'PY'
import csv, json, sys
csv_path, out_path, start, series_id = sys.argv[1:5]
rows = []
with open(csv_path) as f:
    for r in csv.DictReader(f):
        d = r["observation_date"]
        v = r.get(series_id, "").strip()
        if d >= start and v not in ("", "."):
            rows.append({"d": d, "v": round(float(v) * 52)})
out = {
    "label": "U.S. average salary",
    "unit": "USD per year",
    "source": "U.S. BLS Average Weekly Earnings, Total Private (FRED %s) × 52" % series_id,
    "seriesId": series_id,
    "series": rows,
}
with open(out_path, "w") as f:
    json.dump(out, f, separators=(",", ":"))
print("salary points: %d (%s -> %s), latest $%s/yr"
      % (len(rows), rows[0]["d"], rows[-1]["d"], format(rows[-1]["v"], ",")))
PY
