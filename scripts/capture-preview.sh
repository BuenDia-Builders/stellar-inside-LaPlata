#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
npm run preview:files
mkdir -p capturas

for scene in la-plata que-es-stellar un-pago; do
  page=$(node -e 'process.stdout.write(require("node:url").pathToFileURL(process.argv[1]).href)' "$PWD/preview-local/leer/$scene/index.html")
  npm exec --package=playwright -- playwright screenshot --channel=chrome --viewport-size="1440,900" --full-page --wait-for-timeout=150 "$page" "capturas/$scene-desktop.png"
  npm exec --package=playwright -- playwright screenshot --channel=chrome --viewport-size="390,844" --full-page --wait-for-timeout=150 "$page" "capturas/$scene-movil.png"
done
