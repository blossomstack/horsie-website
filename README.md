# horsie-website

Static landing page for [horsie.dev](https://horsie.dev): the open-source,
local-first Horsie workbench ([blossomstack/horsie](https://github.com/blossomstack/horsie)).

- `site/` is the whole site (plain HTML + CSS, no framework, no dependencies).
- `bun run build` copies `site/` to `dist/`, which CI deploys to Cloudflare Pages.
- `site/privacy.html` is the privacy policy at `/privacy` (Pages serves `x.html` at `/x`); the Horsie iOS app links to it. Its source of truth is `docs/privacy-policy.md` in `blossomstack/horsie-ios`; keep the two in sync.
- `site/_redirects`: `/docs` redirects (301) to the docs in the GitHub repo. There is no SPA catch-all; unknown paths serve `site/404.html`.
- The "Try it" block in `site/index.html` resolves the latest `blossomstack/horsie` release tag at paste time, so it never needs a bump.
  CI runs `scripts/check-release-assets.sh`, which only warns (never fails) if the latest release lacks the assets the block downloads.
- Docs live in the horsie repo: https://github.com/blossomstack/horsie/tree/main/docs

Pushing to `main` deploys to production.
