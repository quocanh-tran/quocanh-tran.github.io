# Quoc Anh Tran's academic website

This is a static website built with ordinary HTML and a shared stylesheet.
No build step, package manager, or framework is required.

## Editing content

- **Photo:** replace `imgs/profile.jpg` with a new image (keep the filename, or change the `src` in `index.html`). A square crop around the face and shoulders works well.
- **CV:** replace `docs/cv.pdf`. Update the date in the CV button label and its `aria-label` in all five HTML pages.
- **Biography, email, office and teaching:** edit the labeled sections in `index.html`.
- **Papers and notes:** in `index.html`, copy an existing `<article class="entry">...</article>` block into the appropriate section. Change its title, status, links and abstract. Put the corresponding PDF in `docs/`.
- **Talk notes:** edit the list in `talknotes.html`.
- **Seminars and reading groups:** edit the list in `pastevents.html`. The two existing schedules and references are in `BB-toroidal.html` and `K3.html`.
- **Links:** use `target="_blank" rel="noopener"` on links to documents and external websites, including arXiv, so they open in a new tab. Use ordinary links for the site's own HTML pages and section anchors.

Write LaTeX directly in an abstract. Use `\(...\)` (or `$...$`) for inline math and `\[...\]` (or `$$...$$`) for display math. For alignment characters and other HTML special characters, write `&amp;`, `&lt;`, and `&gt;` as appropriate. KaTeX renders the formulas with local fonts when an abstract is opened.

## Design and preview

- `style.css` contains the shared colors, layout, typography, buttons and mobile rules.
- `abstracts.js` handles the on-demand loading of the bundled KaTeX math renderer (`assets/katex/`, version 0.19.1). No changes here are needed when adding abstracts.

To preview the entire site locally, run `python3 -m http.server 8000` in the repository folder and visit `http://localhost:8000/`. Stop the server with Ctrl+C when finished.
