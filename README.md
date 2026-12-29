# Ahmad Waheed — Portfolio

A responsive, dependency-free portfolio for GitHub Pages. The redesign uses semantic HTML, custom CSS, and vanilla JavaScript, with self-hosted open-source fonts (OFL licenses in assets/). Project artwork depicts illustrative architecture or workflows, not product screenshots.

## Preview locally

Clone the repository and check out the portfolio-redesign branch. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. No installation or build step is needed.

## Content

- `index.html`: sections, project summaries, role history, skills and links
- `style.css`: theme, responsive layout, illustrative graphics
- `script.js`: project case-study data, filters, dialogs, navigation, copy-email
- Résumé links open a request email until a public PDF is explicitly approved.
- `assets/`: self-hosted fonts and site icon

This branch is for review. Merging into the GitHub Pages publishing branch updates the site; review details and links before merging.
