# Germany at the World Cup

An interactive, responsive history of Germany's men's FIFA World Cup campaigns
from 1934 to 2026. The site includes a ranking timeline, tournament filters,
campaign summaries, and source links.

## Local development

Requirements: Node.js 22 or later.

```bash
npm ci
npm run dev
```

## Static preview

Generate the static site:

```bash
npm run build:static
```

The output is written to `out/`. Preview it locally with:

```bash
python -m http.server 4173 --directory out
```

Then open <http://localhost:4173>. Press `Ctrl+C` in the terminal to stop the
preview server.

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and publishes the
site whenever a commit is pushed to `main`.

In the GitHub repository, select **Settings → Pages → Build and deployment →
Source → GitHub Actions**.

## Privacy and generated files

Dependencies, local environment files, static build output, development caches,
logs, and common private-key files are excluded through `.gitignore`. Never
commit credentials or API keys to this repository.

## Data sources

Tournament references are linked in the website footer and include FIFA and the
German Football Association (DFB).
