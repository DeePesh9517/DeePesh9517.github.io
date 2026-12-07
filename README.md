# deepesh9517.github.io

Personal portfolio and AI blog for [Deepesh Kothari](https://deepesh9517.github.io).

## Local development

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 4325
```

## Publish

The live site is the static build committed to the repo root (and `docs/`) so GitHub Pages can serve it from `main`.

After content changes:

```bash
npm run build
cp -a dist/. docs/
cp -a dist/. ./
git add -A && git commit -m "Update site" && git push
```

Optional cleaner setup later: in **Settings → Pages**, set Source to **GitHub Actions**. Then the workflow in `.github/workflows/deploy.yml` can deploy `dist/` automatically and you can stop committing the build output.
