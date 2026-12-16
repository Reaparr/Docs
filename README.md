# Reaparr Docs

The documentation website for [Reaparr](https://github.com/Reaparr/Reaparr).

Hosted on [www.reaparr.rocks](https://www.reaparr.rocks/?utm_source=github&utm_medium=referral&utm_campaign=docs_readme&utm_content=homepage)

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
