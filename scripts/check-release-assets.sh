#!/bin/sh
# Warn (never fail) if the latest horsie release lacks the assets the "Try it"
# block in site/index.html downloads. The block resolves the tag itself, so a
# new horsie release never needs a site change and never blocks a deploy.
repo=https://github.com/blossomstack/horsie
warn() { echo "::warning title=Try it block::$*"; exit 0; }
tag=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "$repo/releases/latest" | sed 's#.*/##')
case "$tag" in v[0-9]*) ;; *) warn "could not resolve the latest horsie release (got '$tag')" ;; esac
tarball="Horsie-$tag-darwin-arm64.tar.gz"
curl -fsSIL -o /dev/null "$repo/releases/download/$tag/$tarball" || warn "$tag has no $tarball"
curl -fsSL "$repo/releases/download/$tag/SHA256SUMS.txt" | grep -q "  $tarball\$" || warn "$tag SHA256SUMS.txt is missing or does not list $tarball"
server="horsie-server-$tag-linux-x86_64.tar.gz"
curl -fsSIL -o /dev/null "$repo/releases/download/$tag/$server" || warn "$tag has no $server"
curl -fsSL "$repo/releases/download/$tag/SHA256SUMS.txt" | grep -q "  $server\$" || warn "$tag SHA256SUMS.txt does not list $server"
echo "check-release-assets: latest release $tag has $tarball, $server and matching SHA256SUMS.txt entries"
