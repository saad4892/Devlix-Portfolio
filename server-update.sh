#!/usr/bin/env bash
# Run on InterServer after FTP deploy (cPanel Node terminal or SSH):
#   bash server-update.sh
set -euo pipefail
cd "$(dirname "$0")"

echo "==> npm install (production)"
npm install --omit=dev

echo "==> next build"
npm run build

echo "==> restart (Passenger)"
mkdir -p tmp
touch tmp/restart.txt

echo "✓ Done. Site should serve the new build."
