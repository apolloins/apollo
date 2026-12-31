#!/usr/bin/env bash
# Builds public/documents/constat-amiable-2023-cn.pdf (needs nix).
set -euo pipefail
cd "$(dirname "$0")"
get() { nix build --no-link --print-out-paths "nixpkgs#$1"; }
fonts="$(get noto-fonts-cjk-sans-static):$(get carlito):$(get lxgw-wenkai)"
args=(); IFS=: read -ra dirs <<<"$fonts"; for d in "${dirs[@]}"; do args+=(--font-path "$d"); done
nix run nixpkgs#typst -- compile --ignore-system-fonts "${args[@]}" \
  constat-amiable-2023-cn.typ ../public/documents/constat-amiable-2023-cn.pdf
