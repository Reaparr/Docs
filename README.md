# Reaparr Docs

The documentation website for [Reaparr](https://github.com/Reaparr/Reaparr).

Hosted on https://www.reaparr.rocks/

## Contributing

## Setup

Make sure to install the dependencies:

```bash
bun install
```

## Development Server

Start the development server on http://localhost:4000

```bash
bun run dev
```

## Release updates

Run `bun run dev` and open [Updates](http://localhost:4000/updates). Drafts appear here only during development. Keep the dev server on localhost.

Use `plans/updates/articles/1.1.md` for the draft and `plans/updates/img/1.1/` for its screenshots and 1200 × 630 JPEG share image. These files are local and Git-ignored. Use `path: /updates/1.1`, a quoted full `version`, `title`, `description`, `author`, `image` and `imageAlt` in front matter. Reference images as `/img/updates/1.1/filename.webp` in `feature-screenshot` blocks. Include width, height and caption; mark the first image `eager`.

When Stable ships, check the article against the final release, replace preview instructions with upgrade notes and add `publishedAt` as a quoted `YYYY-MM-DD` date. Move the Markdown to `content/updates/1.1.md` and its image directory to `public/img/updates/1.1/`. The URLs stay the same. The 1.0 entry links to the original `/v1.0` launch page.

## Production

Build the application for production:

```bash
bun run generate
```

Locally preview production build:

```bash
bun run preview
```

Checkout the [deployment documentation](https://v3.nuxtjs.org/docs/deployment) for more information.

### Amplify redirects and indexing

In the Amplify app, go to **Hosting → Rewrites and redirects → Manage redirects**. Merge the rules in [`amplify-redirects.json`](amplify-redirects.json) into the existing rules, before any catch-all rewrites. Replace any old temporary apex-to-`www` rule rather than adding a duplicate. Amplify stores these rules in the console; `amplify.yml` only controls the build.

After deploying, confirm the non-`www` host redirects permanently to the same path on `www`, `/docs` redirects to `/docs/getting-started`, and the trailing-slash version of `/docs/getting-started` redirects to the clean URL. Unknown pages should still end at a `404`.

In Google Search Console, use the `reaparr.rocks` Domain property to inspect the `www` and non-`www` homepages. Submit `https://www.reaparr.rocks/sitemap.xml` and request indexing for the `www` homepage after verifying the live deployment.
