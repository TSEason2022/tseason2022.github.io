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
3. Add `projects/<slug>/art.html` for the illustration and `sections.html` for the article. To place an example in the body, put `@FIGURE@` on its own line where the illustration belongs. Otherwise the illustration appears beside the title. Start each section with a unique `id` followed by the `data-nav` label. The template adds the reading list and citation. An optional `takeaway.html` adds the key results immediately after the synopsis, ahead of the author and resource links.
4. For project-specific presentation or interaction, add `assets/<slug>.css` or `assets/<slug>.js` at the repository root. The builder finds them automatically. Keep the default illustration readable without JavaScript.
5. Rebuild and check the homepage card, section navigation, mobile layout and copied citation.

The templates use uppercase tokens wrapped in `@`. Only trusted, author-written HTML belongs in the article fragments and the catalog's `intro`, `summary` and `card_highlights` fields. Each homepage card shows its question. By default the project summary stays on the project page. Omit the summary when the project opens with the original abstract. Add an `answer` to lead the summary in bold and show it on both pages, or supply a `card_highlights` list of paragraphs just for the homepage. Common styles live in `assets/projects.css` and `assets/publications.css`. Shared clipboard and selection controls live in `assets/site.js`.

## Separate supplemental projects

Set the parent publication's `supplement` field to a unique slug. Under `templates/supplements/<slug>/`, edit `card.html` for the standalone description after the publication and `index.html` for the page at `/projects/<slug>/`. Use the shared tokens `@PATH@` and `@PARENT@` for the two URLs. The card uses `@HEADING@` to follow the heading hierarchy and `@ANCHOR@` to preserve links. These projects do not add a publication, a citation, or a next-publication link.

## TIN supplement formulas

Edit the TeX between \(...\) or \[...\] in the supplement templates. The static pages use native MathML. Only after changing a formula, refresh the checked-in formulas.json before running the normal build and check.

~~~sh
uv run --no-project --with latex2mathml==3.81.1 python _src/tin_math.py
python3 _src/build.py
python3 _src/build.py --check
~~~

The locally served TIN Math font is a renamed WOFF2 subset of STIX Two Math 2.12 for these formulas, licensed under the [SIL Open Font License 1.1](../assets/fonts/OFL.txt). The math layout tables and script glyphs are retained. For new symbols outside the subset, check font coverage and the narrowest supported layout.
