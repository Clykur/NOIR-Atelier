#!/usr/bin/env sh
# Ensures CI installs only what we need for the Vercel frontend build.
set -eu

echo "[patch] Running frontend-scoped install/build" 

pnpm install --frozen-lockfile
pnpm --filter @workspace/noir-atelier... run build

