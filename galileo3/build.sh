#!/bin/sh
# Bundles the harness together with Forge's app/lib (read-only) using Forge's own esbuild.
set -e
cd "$(dirname "$0")"
FORGE=../../queen-agency
$FORGE/node_modules/.bin/esbuild src/main.ts --bundle --platform=node --format=esm --outfile=dist/main.mjs --log-level=warning \
  --banner:js="import{createRequire as __cr}from'module';const require=__cr(import.meta.url);"
