#!/bin/sh
# Fail the build if the TAG in the "Try it" block is not the latest horsie release
# or its assets are missing, so the copy-paste install never goes stale.
set -eu
repo=https://github.com/blossomstack/horsie
tag=$(sed -n 's/^.*TAG=\(v[0-9][0-9.]*\).*$/\1/p' site/index.html | head -n 1)
[ -n "$tag" ] || { echo "check-release-tag: no TAG=vX.Y.Z in site/index.html" >&2; exit 1; }
latest=$(curl -fsSI "$repo/releases/latest" | tr -d '\r' | sed -n 's|^[Ll]ocation: .*/releases/tag/||p')
[ "$tag" = "$latest" ] || { echo "check-release-tag: site TAG=$tag but latest release is '$latest'; bump TAG in site/index.html" >&2; exit 1; }
for f in "Horsie-$tag-darwin-arm64.tar.gz" SHA256SUMS.txt; do
  curl -fsSIL -o /dev/null "$repo/releases/download/$tag/$f" || { echo "check-release-tag: missing asset $f in $tag" >&2; exit 1; }
done
echo "check-release-tag: TAG=$tag is the latest release and its assets exist"
