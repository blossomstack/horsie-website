.PHONY: build preview
# Copy the static site into dist/ (what Cloudflare Pages deploys).
build:
	bun run build
preview: build
	cd dist && python3 -m http.server 8080
