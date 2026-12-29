#!/bin/bash
# creates or completes the video workspace; files already there are kept
set -e; W="${1:-$HOME/tiktok-content}"; K="$(cd "$(dirname "$0")" && pwd)/kit"
for c in node npm ffmpeg ffprobe python3; do command -v $c >/dev/null || { echo "missing: $c"; exit 1; }; done
[ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ] || { echo "missing: Google Chrome"; exit 1; }
mkdir -p "$W/source"; cp -Rn "$K/." "$W/source/" || true
[ -f "$W/README.md" ] || printf '# TikTok videos (@tn.quan.chung)\n\n| # | Video | Dài | Lịch đăng (giờ VN) |\n|---|---|---|---|\n' > "$W/README.md"
cd "$W/source"; [ -d node_modules/three ] || npm i --ignore-scripts --no-audit --no-fund --silent
echo "ready: $W"
