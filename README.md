# Personal slides

Slides by Yulei Zhang, built with [Slidev](https://sli.dev) and published at <https://avencastf.github.io/Personal_Slides/>.

Each top-level directory is a collection with its own `package.json`, theme and `talks.json`. `collections.json` lists the collections shown on the landing page.

```bash
node tools/build.mjs --install   # install and build every collection into site/
python3 -m http.server 4317 --bind 127.0.0.1 --directory site
```

To add a talk, register it in the collection's `talks.json`. To add a collection, create the directory (with an `npm run build` that writes to its own `site/`) and add it to `collections.json`. A push to `main` rebuilds and deploys the site.
