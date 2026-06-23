#!/bin/bash
# Refresh the dataset: pull monthly Forbes Real-Time Billionaires snapshots from
# the Wayback Machine, reduce them, then rebuild data.json + index.html.
# Usage: ./update.sh   (re-uses cached snapshots; only fetches missing months)
set -u
ROOT="$(cd "$(dirname "$0")" && pwd)"
RAW="$ROOT/.cache/raw"
mkdir -p "$RAW"
URL="forbes.com/forbesapi/person/rtb/0/position/true.json"
FROM="${FROM:-20190101}"
TO="${TO:-$(date +%Y%m%d)}"

echo "Listing monthly snapshots ${FROM}..${TO} ..."
curl -s --max-time 60 \
  "http://web.archive.org/cdx/search/cdx?url=${URL}&output=json&from=${FROM}&to=${TO}&filter=statuscode:200&collapse=timestamp:6" \
  | jq -r '.[1:][] | .[1]' > "$RAW/../ts_list.txt"
echo "  $(wc -l < "$RAW/../ts_list.txt") months."

reduce_one() {
  ts="$1"; d="${ts:0:4}-${ts:4:2}-${ts:6:2}"; out="$RAW/${ts}.json"
  [ -s "$out" ] && { echo "  cached $d"; return; }
  tmp="$RAW/.${ts}.full"
  for attempt in 1 2 3 4; do
    curl -s --compressed --retry 6 --retry-delay 3 --retry-all-errors --max-time 120 \
      "http://web.archive.org/web/${ts}id_/https://www.forbes.com/forbesapi/person/rtb/0/position/true.json" -o "$tmp"
    jq -c --arg d "$d" \
      '{date:$d, people:[.personList.personsLists[] | select(.finalWorth!=null) | {n:.personName, w:.finalWorth, r:.rank, s:.source, i:(.industries[0]//null), c:.countryOfCitizenship}]}' \
      "$tmp" > "$out" 2>/dev/null
    if [ -s "$out" ] && jq -e '.people|length>0' "$out" >/dev/null 2>&1; then
      echo "  ok $d ($(jq '.people|length' "$out") people)"; rm -f "$tmp"; return
    fi
    rm -f "$out"; sleep $((attempt*3))
  done
  echo "  FAIL $d"; rm -f "$tmp"
}
export -f reduce_one; export RAW
cat "$RAW/../ts_list.txt" | xargs -P 2 -I TS bash -c 'reduce_one "$@"' _ TS

echo "Building site ..."
python3 "$ROOT/scripts/generate.py"
echo "Done. Deploy with:  vercel deploy --prod"
