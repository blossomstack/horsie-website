# horsie-website

Static landing page for [horsie.dev](https://horsie.dev): the open-source,
local-first Horsie workbench ([blossomstack/horsie](https://github.com/blossomstack/horsie)).

- `site/` is the whole site (plain HTML + CSS, no framework, no dependencies).
- `bun run build` copies `site/` to `dist/`, which CI deploys to Cloudflare Pages.
- `site/_redirects`: `/docs` redirects (301) to the docs in the GitHub repo. There is no SPA catch-all; unknown paths serve `site/404.html`.
- The "Try it" block in `site/index.html` pins `TAG=vX.Y.Z`. The build (`scripts/check-release-tag.sh`) fails unless it is the latest
  `blossomstack/horsie` release and its assets exist, so bump `TAG` with every horsie release.
- Docs live in the horsie repo: https://github.com/blossomstack/horsie/tree/main/docs

Pushing to `main` deploys to production.
