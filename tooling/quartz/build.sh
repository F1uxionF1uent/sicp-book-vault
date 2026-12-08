#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
bash tooling/quartz/stage-workspace.sh
(
  cd .quartz-build
  npm ci
  npm ci --prefix quartz/components/atlas-graph
  npx --no-install tsc --noEmit
  npx --no-install quartz build
)
node tooling/quartz/verify-publication.mjs
