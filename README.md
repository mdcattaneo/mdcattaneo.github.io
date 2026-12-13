# Matias D. Cattaneo

[Personal academic website](https://mdcattaneo.github.io/) of Prof. Matias D. Cattaneo, Princeton University. GitHub Pages builds the site with Jekyll.

## Editing the site

- Edit page content in the top-level HTML files. Their front matter defines the page title, body class, permalink and any redirects. Preserve existing URLs, including the redirect from `/publications/` to `/research/`.
- `_layouts/default.html` assembles the shared templates in `_includes/`. The head uses `body_class` to look up section descriptions in `_data/page_descriptions.yml`. The homepage uses the description in `_config.yml`.
- Edit navigation in `_data/navigation.yml`. The header and homepage contact block both read the `utility` list, so the CV and profile links stay in sync.
- The menu switches layouts at 1090px. Keep the breakpoint in `assets/css/styles.css` and `assets/js/navigation.js` in sync.
- Images and icons live in `assets/images/`. PDF directories include `papers/`, `books/`, `cv/` and `lok/`.

## Links

Use `relative_url` for local paths, for example `{{ '/research/' | relative_url }}`. Site navigation and in-page links stay in the same tab. External links and all PDFs, including the CV, open in a new tab with `target="_blank" rel="noopener noreferrer"`.

## Local development

With Ruby and Bundler installed, run these commands from the repository root. A temporary destination keeps generated files outside the working tree.

```sh
bundle install
preview_dir="$(mktemp -d)"
bundle exec jekyll build --trace --destination "$preview_dir"
bundle exec jekyll serve --config _config.yml,_config.local.yml --destination "$preview_dir"
```

Preview the site at [localhost:4000](http://localhost:4000/). The local configuration overrides the production URL.
