# Editing the research site

The homepage and each project are static pages. Edit the files in this directory, then commit the generated HTML alongside the source changes. GitHub Pages serves the checked-in HTML directly.

From the repository root, use Python 3.10 or newer. No additional packages are needed.

```sh
python3 _src/build.py
python3 _src/build.py --check
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/) and follow the project links. The check command exits with an error if a generated page is stale or missing.

## Adding a project

1. Add an entry in `publications.json` using an existing entry of the same kind as a guide. Use a unique slug, homepage anchor and citation key. Preserve existing slugs and anchors so published links keep working. Entries appear in catalog order within each section. The same order drives the next-project links.
2. Put the primary source first in `resources`. Each resource contains its label, URL and a short description. Use `actions` to select the labels to show as buttons. The catalog supplies the metadata and both copies of the BibTeX entry.
3. Add `projects/<slug>/art.html` for the illustration and `sections.html` for the article. Start each section with a unique `id` followed by the `data-nav` label. The template adds the reading list and citation. An optional `takeaway.html` adds a short section after the introduction.
4. For project-specific presentation or interaction, add `assets/<slug>.css` or `assets/<slug>.js` at the repository root. The builder finds them automatically. Keep the default illustration readable without JavaScript.
5. Rebuild and check the homepage card, section navigation, mobile layout and copied citation.

The templates use uppercase tokens wrapped in `@`. Only trusted, author-written HTML belongs in the article fragments and the catalog's `intro` and `summary` fields. Common styles live in `assets/projects.css` and `assets/publications.css`. Shared clipboard and selection controls live in `assets/site.js`.
