# The commands of this project. Bun 1.4.5 is what the published files were built with.
default:
    @just --list

# web/ and plugins/ become docs/
build:
    bun run build

# the page with the live sky: http://127.0.0.1:4393/chiang-mai-traffic-wasm/
start:
    bun run start

# arrows, plugins, aircraft, search, and both engines bit for bit
check:
    bun run check

# the version by the calendar: shows it; --apply writes it, --stable leaves "-alpha.…" away
calver *ARGS:
    bun tools/calver.ts {{ARGS}}
