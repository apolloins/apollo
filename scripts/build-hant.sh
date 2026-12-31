#!/usr/bin/env bash
# Generates what is derived for /guide and /quote (needs nix):
#   src/lib/{guide,quote}/zh-hant.ts   from zh.ts (OpenCC s2tw + fixes)
#   src/lib/insurers.json              from ../knowledge/insurers.json, the one
#                                      checked list of claims lines (committed:
#                                      Netlify only sees this repository)
set -euo pipefail
cd "$(dirname "$0")/.."
hant() { nix shell nixpkgs#opencc -c opencc -c s2tw.json | sed -E 's/聯繫/聯絡/g; s/併/並/g; s/籤/簽/g; s/鏈接/連結/g; s/回復/回覆/g; s/盡快/儘快/g'; }
for p in guide quote; do
  { echo "// GENERATED from zh.ts by scripts/build-hant.sh; do not edit."
    grep -v '^//' "src/lib/$p/zh.ts" | hant; } > "src/lib/$p/zh-hant.ts"
done
tmp=$(mktemp); trap 'rm -f "$tmp"' EXIT
list=${1:-../knowledge/insurers.json}
jq '[.insurers[] | select(.phone != "") | {key, name, also: (.also // ""), phone, hours, note, online, checked}]' "$list" > "$tmp"
jq -r '.[].note' "$tmp" | hant | jq -R . | jq -s --slurpfile a "$tmp" \
  '. as $n | $a[0] | to_entries | map(.value + {noteHant: $n[.key]})' > src/lib/insurers.json
