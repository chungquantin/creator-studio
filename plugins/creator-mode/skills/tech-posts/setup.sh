#!/bin/bash
# creates or completes the post workspace; files already there are kept
set -e; W="${1:-$HOME/threads-content}"; K="$(cd "$(dirname "$0")" && pwd)/kit"
[ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ] || { echo "missing: Google Chrome"; exit 1; }
mkdir -p "$W/posts"; cp -Rn "$K/." "$W/" || true
[ -f "$W/topics.md" ] || printf '# Topics already used (one line per scheduled post)\n\n' > "$W/topics.md"
echo "ready: $W"
