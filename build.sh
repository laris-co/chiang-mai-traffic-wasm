#!/bin/sh
# Builds the page into docs/, the folder GitHub Pages serves (run by `bun run build`). Everything in it is a plain file.
set -e
cd "$(dirname "$0")"
mkdir -p docs/fonts docs/lib docs/plugins docs/partners
# three.js goes in as files of its own, and the import map in index.html says where "three" is. Everything on the page then
# uses the same three.js, also a plugin that was not built together with it.
T=node_modules/three
for f in core module nodes webgpu tsl; do bun build $T/build/three.$f.js --no-bundle --minify --outfile docs/lib/three.$f.js; done
for f in controls/OrbitControls controls/MapControls renderers/CSS2DRenderer loaders/GLTFLoader utils/BufferGeometryUtils utils/SkeletonUtils; do
  mkdir -p docs/lib/addons/"${f%/*}"; bun build $T/examples/jsm/$f.js --no-bundle --minify --outfile docs/lib/addons/$f.js; done
# CALVER: the version people see (package.json; `just calver --apply` renews it). STAMP: what is in this build, as a number. The
# page asks for its files with that, so a browser never mixes two builds
CALVER=$(sed -n 's/.*"version": "\(.*\)".*/\1/p' package.json)
STAMP=$(cat web/*.js web/*.css web/*.html plugins/plugins.json $(find plugins -type f -name '*.js' -o -type f -name '*.ts' -o -type f -name '*.css' -o -type f -name '*.json' | sort) | cksum | cut -d' ' -f1)
# BYTES: the sizes of the map files, for the percentage while they load
BYTES="{\"city.json\":$(($(wc -c < web/city.json))),\"buildings.bin\":$(($(wc -c < web/buildings.bin)))}"
# --splitting: what only some visitors need (WebGPU) becomes a file of its own, fetched when it is asked for. The names are
# fixed, so a rebuild writes over the old ones.
bun build web/main.js --external three --define BYTES="$BYTES" --define CALVER="\"$CALVER\"" --define STAMP="\"$STAMP\"" --outdir docs --minify --splitting --chunk-naming 'chunk-[name].[ext]'
sed "s/\"main.js\"/\"main.js?v=$STAMP\"/g; s/\"style.css\"/\"style.css?v=$STAMP\"/g" web/index.html > docs/index.html
cp web/style.css web/city.json web/buildings.bin web/og.jpg docs/
cp web/partners/* docs/partners/
# Every plugin becomes a folder that works by itself: index.js with all it needs but three.js, its engine as WebAssembly when
# there is an engine.ts (AssemblyScript; no imports, no runtime), and its other files as they are. server.ts stays out: that is
# for tools/serve.ts.
cp plugins/plugins.json docs/plugins/
for p in $(sed -n 's/.*"id": *"\([^"]*\)".*/\1/p' plugins/plugins.json); do
  d="plugins/$p/"; mkdir -p "docs/plugins/$p"
  bun build "${d}index.js" --external three --outdir "docs/plugins/$p" --minify --splitting --chunk-naming 'part-[name].[ext]'
  [ ! -f "${d}engine.ts" ] || bunx asc "${d}engine.ts" -o "docs/plugins/$p/engine.wasm" -O3 --converge --noAssert --runtime stub --use abort=
  for f in "$d"*; do case "$f" in *.js|*.ts|*.md) ;; *) cp "$f" "docs/plugins/$p/";; esac; done
done
F=node_modules/@fontsource/ibm-plex-sans-thai
for w in 400 600 700; do cp $F/files/ibm-plex-sans-thai-thai-$w-normal.woff2 $F/files/ibm-plex-sans-thai-latin-$w-normal.woff2 docs/fonts/; done
# The licences of what the page carries: the map data (NOTICE.md), this code, three.js, the Lucide icons, the IBM Plex Sans Thai font
{ cat NOTICE.md; printf '\n\n==== chiang-mai-traffic-wasm\n\n'; cat LICENSE
  for p in three lucide @fontsource/ibm-plex-sans-thai; do printf '\n\n==== %s\n\n' "$p"; cat "node_modules/$p/LICENSE"; done; } > docs/licenses.txt
: > docs/.nojekyll   # GitHub Pages: serve the files as they are
