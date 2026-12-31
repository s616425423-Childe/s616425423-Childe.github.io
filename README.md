# Chuxuan Cai — Personal Website

[Academic homepage](https://s616425423-childe.github.io/) · [Beyond Robotics](https://s616425423-childe.github.io/life.html)

A static website hosted on GitHub Pages. No build tools or dependencies are required.

## File structure

| File or directory | What to edit |
| --- | --- |
| `index.html` | Academic introduction, profile links, research summaries, project summaries, education and contact |
| `style.css` | Shared layout, colors, typography, portraits, project cards, media and mobile styles |
| `projects/` | Six independent research and project detail pages |
| `assets/` | Public portrait, CV, research figures and demonstration media |
| `life.html` | Dark personal homepage (Beyond Robotics); add future personal content here |
| `life.css` | Personal-page colors, background and layout |

Each project has its own HTML file. Update both the homepage summary and the detail page when needed. The six detail pages link back to the homepage using `../index.html` and relative paths.

## Switching between the two sides

The academic homepage and project pages explicitly use `data-theme="light"`. Their moon link opens `life.html`, which uses `data-theme="dark"`. The sun link on the personal page returns to `index.html`. The two pages do not depend on JavaScript, saved browser preferences or the operating system theme.

## Local preview

From the directory containing `index.html`:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) and refresh after saving edits. Press Ctrl+C to stop the local server. VS Code's Alt+Z enables word wrapping.

## Publish

Before editing, synchronize the latest `main` version (with a clean working tree). Preview your changes locally. Stage and commit only the intended files, then push to `main`. Check [Actions](https://github.com/s616425423-Childe/s616425423-Childe.github.io/actions) for the Pages deployment.

The CV links all use `assets/Chuxuan_Cai_Academic_CV.pdf`, so replacing that file at the same path updates the existing links. When changing styles, update the version query on the relevant stylesheet links if necessary to refresh browser caches.

This repository is public. Keep private papers, internal lab files, unpublished data, and credentials outside it.
