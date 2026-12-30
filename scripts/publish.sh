#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

cd "$SITE_ROOT"

echo "1/3 Syncing 01 Courses/ from Obsidian vault..."
node scripts/sync-vault.mjs

echo "2/3 Building Quartz site locally to verify..."
npx quartz build

if [ -z "$(git status --porcelain content/)" ]; then
  echo "No note changes detected since last publish."
  exit 0
fi

echo "3/3 Committing and pushing to GitHub Pages..."
git add content/
MSG="${1:-Sync EP coursework notes ($(date '+%Y-%m-%d %H:%M'))}"
git commit -m "$MSG"
git push origin main

echo "Done! GitHub Pages will update in ~30-60s at:"
echo "  https://devang-a.github.io/ep-coursework/"
