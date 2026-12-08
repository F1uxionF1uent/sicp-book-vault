#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
quartz_commit=9d7f740dee199784159d1bc26a7095cd2ad41600
work_dir=$(mktemp -d .quartz-build.XXXXXX)
trap 'rm -rf -- "$work_dir"' EXIT
curl -fsSL --retry 3 "https://codeload.github.com/jackyzha0/quartz/tar.gz/$quartz_commit" |
  tar -xz --strip-components=1 -C "$work_dir"
cp -a quartz-overlay/. "$work_dir/"
cp -a content/. "$work_dir/content/"
python3 tooling/quartz/configure.py "$work_dir"
if [[ -e .quartz-build ]]; then
  [[ -f .quartz-build/.template-generated && ! -L .quartz-build ]] || { echo "Existing .quartz-build is not a generated workspace" >&2; exit 1; }
  rm -rf -- .quartz-build
fi
touch "$work_dir/.template-generated"
mv -T "$work_dir" .quartz-build
