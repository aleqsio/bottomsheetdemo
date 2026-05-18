#!/usr/bin/env bash
# Capture a still screenshot of the booted iOS simulator into ./screenshots/.
# Usage: ./screenshot.sh [name]
set -euo pipefail
NAME="${1:-shot}"
ROOT="$(cd "$(dirname "$0")" && pwd)"
DIR="$ROOT/screenshots"
mkdir -p "$DIR"
xcrun simctl io booted screenshot "$DIR/$NAME.png"
echo "✓ $DIR/$NAME.png"
