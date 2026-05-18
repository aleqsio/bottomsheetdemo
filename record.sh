#!/usr/bin/env bash
# Record a demo from the booted iOS simulator into video/public/recordings/.
#
# Usage:
#   ./record.sh native
#   ./record.sh content
#   ./record.sh modal
#   ./record.sh scroll
#   ./record.sh position
#   ./record.sh programmatic
#
# 1) The script opens the right demo screen in the running app via deep link.
# 2) Press ENTER when you're ready to record.
# 3) Recording starts. Perform the demo. Press CTRL+C to stop.
# 4) The .mov is converted to .mp4 (H.264) and dropped in video/public/recordings/.

set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "usage: $0 <demo-name>" >&2
  echo "demos: native, content, modal, scroll, position, programmatic" >&2
  exit 1
fi

DEMO="$1"
ROOT="$(cd "$(dirname "$0")" && pwd)"
OUT_DIR="$ROOT/video/public/recordings"
mkdir -p "$OUT_DIR"

MOV="$OUT_DIR/$DEMO.mov"
MP4="$OUT_DIR/$DEMO.mp4"

# Verify a simulator is booted
if ! xcrun simctl list devices booted | grep -q "Booted"; then
  echo "No booted iOS simulator. Run 'npm --prefix demo-app run ios' first." >&2
  exit 1
fi

# Deep-link into the demo screen
echo "→ Opening demo: $DEMO"
xcrun simctl openurl booted "bottomsheetdemo://demos/$DEMO" >/dev/null 2>&1 || true

echo ""
echo "Demo is on screen. Get ready."
read -r -p "Press ENTER to start recording... "

echo "● Recording. Press CTRL+C to stop."
trap 'echo "↻ stopping recording..."' INT
xcrun simctl io booted recordVideo --codec=h264 --force "$MOV" || true
trap - INT

# Wait briefly for the file to flush
sleep 0.5

if [[ ! -f "$MOV" ]]; then
  echo "Recording file missing: $MOV" >&2
  exit 1
fi

echo "→ Converting to mp4 (re-encoding for Remotion)..."
ffmpeg -y -loglevel error -i "$MOV" -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -an "$MP4"
rm "$MOV"

echo "✓ Saved: $MP4"
echo ""
echo "Run more demos:"
echo "  ./record.sh content"
echo "  ./record.sh modal"
echo "  ./record.sh scroll"
echo "  ./record.sh position"
echo "  ./record.sh programmatic"
