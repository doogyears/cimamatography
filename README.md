# sima omarkulova portfolio

Static portfolio. Serve `dist` on port 4173 with Python’s HTTP server.

- `dist/works.js`: work IDs, category, original numbering and catalogue metadata.
- `dist/app.js`: gallery filtering, artwork dialogs, diptych views and exhibition selection.
- `dist/index.html`: English navigation, biography, projects, exhibition and contact copy.
- `dist/style.css`: responsive presentation.
- `dist/images/wall`: edited images for presentation. The gallery displays these only.
- `dist/documents`: downloadable exhibition brochure.

Exhibition selection currently uses the eleven documented catalogue entries (twelve physical pieces including the diptych). Drawings remain in all works and are excluded from this selection. Unknown titles retain work numbers; missing dates and dimensions are not invented. The brochure gives exhibition dates without a year.

Original JPG/RAF, generated full-resolution masters and print exports stay outside the published site. Print postcards are developed separately from original RAW; never use the generated wall images for print reproduction.

Sites project identity and static directory are in `.openai/hosting.json`. Preserve the existing project and audience when publishing.

## Pages

`/` and `/works` show the gallery. `/exhibitions`, `/projects`, `/about`, and `/contact` are standalone static pages. Shared assets and menu links use root-relative URLs so the site can move to cimamatography.com without rewriting links. The custom domain is proposed, not connected.
