# Ahmad Waheed — Portfolio

A responsive, dependency-free portfolio for GitHub Pages. The redesign uses semantic HTML, custom CSS, and vanilla JavaScript, with self-hosted open-source fonts (OFL licenses in assets/). Project artwork depicts illustrative architecture or workflows, not product screenshots.

## Preview locally

Clone the repository. From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. No installation or build step is needed.

## Content

- `index.html`: service offerings, project summaries, role history, skills and client contact
- `style.css`: theme, responsive layout, service cards, workflow explorer and illustrative graphics
- `script.js`: project case studies, filters, dialogs, local workflow simulations, project brief, navigation, copy-email
- Résumé links open a request email until a public PDF is explicitly approved.
- `assets/`: self-hosted fonts, supplied portrait and site icon

The automation explorer uses sample data only; it does not call external systems or LLM APIs. The project brief opens the visitor’s email app or WhatsApp with a pre-filled message; it never sends automatically.

Published through GitHub Pages from the main branch. Previous versions remain available through Git history.

Project screenshots supplied by Ahmad are stored in `assets/projects/` and displayed in the Algarve Connect, Idle Hand and Visume case-study galleries. Other project visuals remain labeled illustrations, not product screenshots.
