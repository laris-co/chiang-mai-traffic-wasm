#!/bin/sh
# Builds the page into docs/, the folder GitHub Pages serves (run by `bun run build`). Everything in it is a plain file.
set -e
cd "$(dirname "$0")"
mkdir -p docs/fonts
# --splitting: the WebGPU renderer (web/webgpu.js) becomes a file of its own, fetched only on ?gpu=webgpu.
# The chunk names are fixed (chunk-main.js, chunk-webgpu.js), so a rebuild writes over the old ones.
# BYTES: the sizes of the map files, for the percentage while they load
BYTES="{\"city.json\":$(($(wc -c < web/city.json))),\"buildings.bin\":$(($(wc -c < web/buildings.bin)))}"
bun build web/main.js --define BYTES="$BYTES" --outdir docs --minify --splitting --chunk-naming 'chunk-[name].[ext]'
cp web/index.html web/style.css web/city.json web/buildings.bin web/og.jpg docs/
# The traffic engine as WebAssembly: src/engine.ts (AssemblyScript) becomes docs/engine.wasm, about 8 kB, with no imports.
# It is the same program as src/engine.js; `bun run check` proves that the two give the same numbers bit for bit.
bunx asc src/engine.ts -o docs/engine.wasm -O3 --converge --noAssert --runtime stub --use abort=
F=node_modules/@fontsource/ibm-plex-sans-thai
for w in 400 600 700; do cp $F/files/ibm-plex-sans-thai-thai-$w-normal.woff2 $F/files/ibm-plex-sans-thai-latin-$w-normal.woff2 docs/fonts/; done
# The licences of what the page carries: the map data (NOTICE.md), this code, three.js, the Lucide icons, the IBM Plex Sans Thai font
{ cat NOTICE.md; printf '\n\n==== chiang-mai-traffic-wasm\n\n'; cat LICENSE
  for p in three lucide @fontsource/ibm-plex-sans-thai; do printf '\n\n==== %s\n\n' "$p"; cat "node_modules/$p/LICENSE"; done; } > docs/licenses.txt
: > docs/.nojekyll   # GitHub Pages: serve the files as they are
