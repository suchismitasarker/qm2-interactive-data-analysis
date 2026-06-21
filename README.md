# CHESS ID4B / QM2 — Data Analysis App Documentation
https://suchismitasarker.github.io/qm2-interactive-data-analysis/


A self-contained static documentation site for the QM2 (ID4B) Quantum Materials beamline
Data Analysis web application (`app_updated.py`). It is plain HTML/CSS/JS with **no build step**,
so GitHub Pages can serve it directly.

## Contents

| File | Page |
|------|------|
| `index.html` | Overview |
| `getting-started.html` | Installation & Setup |
| `user-guide.html` | Feature Walkthrough (all tools) |
| `publication-report.html` | The 5-page publication PDF |
| `api-reference.html` | All HTTP routes |
| `deployment.html` | Production deploy + publishing these docs |
| `assets/` | Shared `style.css`, `app.js`, `search-index.js` |
| `.nojekyll` | Tells GitHub Pages to skip Jekyll processing |

## Publish to GitHub Pages

1. Commit this `docs/` folder to the `CHESS-ID4B-QM2` repository.
2. Go to **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*, pick your branch, and set the folder to **`/docs`**.
4. Save. The site goes live at `https://<user>.github.io/CHESS-ID4B-QM2/`.

To serve from the repo root instead, move the contents of `docs/` to the top level and set the
Pages folder to `/ (root)`.

## Preview locally

```bash
cd docs
python3 -m http.server 8000
# open http://localhost:8000
```

All links and asset paths are relative, so the site works from a project subpath, the domain
root, or a local folder without any configuration.
