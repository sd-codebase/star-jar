#!/bin/sh
# Make a clean copy of the project for a Netlify deploy.
# The Netlify upload tool sends the whole folder. It does not read .gitignore.
# So we copy the project without the book PDFs, secrets and build files, then deploy the copy.
#
# Use: sh scripts/deploy-copy.sh [target folder]
# Then run the Netlify deploy command inside the target folder.
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:-${TMPDIR:-/tmp}/lsgs-deploy}"
rm -rf "$DEST"
mkdir -p "$DEST"
rsync -a \
  --exclude activity-book \
  --exclude scripts/tts/out \
  --exclude node_modules \
  --exclude dist \
  --exclude dev-dist \
  --exclude .netlify \
  --exclude .env \
  --exclude '*.local' \
  --exclude .DS_Store \
  --exclude .git \
  "$SRC/" "$DEST/"
if [ -e "$DEST/activity-book" ] || [ -e "$DEST/.env" ]; then
  echo "Stop: the copy still has activity-book or .env" >&2
  exit 1
fi
echo "Deploy copy ready: $DEST ($(du -sh "$DEST" | cut -f1))"
