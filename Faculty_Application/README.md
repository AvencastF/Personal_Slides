# Faculty presentations

Run `npm ci` at the repository root. Use `npm run dev -- SJTU_Seminar_20261216` to edit the seminar with live reload. Run `npm run build` and `npm run preview` for the landing page and all registered decks at <http://127.0.0.1:4316/>.

The Warm Porcelain and Ink Slidev theme lives in `shared/theme/`. In `shared/theme/tokens.css`, set `--default-palette` to `original`, `ink-led`, `burgundy-led`, or `gold-led`. This selects the default for the landing page and every talk. The comparison links explicitly select their named preset. Edit the color values in the same file to adjust a preset. Shared layouts and their typography live in `layouts/` and `styles/index.css`. Rebuild the static site and reload after a change.

Each talk has its own `slides.md`, slide sources, and talk-specific components. To add a talk, use `theme: faculty` in the deck frontmatter and register its directory and display metadata in `talks.json`.
