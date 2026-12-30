"# ClippFlow

ClippFlow is a static photo-editing agency website built with HTML, CSS, and vanilla JavaScript.

## Routes

Each public URL is backed by an `index.html` in its matching directory, for example:

- `/services/` → `services/index.html`
- `/blogs/` → `blogs/index.html`
- `/blogs/brand-photo-scaling/` → `blogs/brand-photo-scaling/index.html`

Keep internal links on the trailing-slash URL format. The site does not need a client-side router or server rewrite rules; deploy it on a static host that serves directory index files.

For Vercel, keep the project's Root Directory set to the repository root. `vercel.json` disables framework-specific build detection and publishes the repository root directly, where the site's `index.html`, assets, and route directories live.

## Local preview

From the repository root, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`. Use a local HTTP server rather than opening the HTML files directly, since the site uses root-relative asset and route URLs."
