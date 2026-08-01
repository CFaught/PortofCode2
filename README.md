# Port of Code

A statically generated Next.js blog about self-hosting, local AI, affordable hardware, and digital ownership.

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

The TinaCMS editor is available at `http://localhost:3000/admin/index.html`.

## Publishing an article

Add an `.mdx` file to `content/posts` with this frontmatter:

```yaml
---
title: "Article title"
description: "A concise summary."
date: "2026-08-15"
category: "Self-Hosting"
tags: [Docker, Beginners]
draft: false
---
```

The article list, article route, related posts, RSS feed, and sitemap update automatically on the next build.

Articles can also be created and edited through TinaCMS. The filename is the public article slug. Keep drafts enabled until an article is ready; draft articles are not included in production pages, RSS, or the sitemap.

Uploaded images are stored in `public/uploads`. Prefer lowercase, hyphenated filenames without spaces so their public URLs remain portable.

## Configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` to the production origin.
- `NEXT_PUBLIC_NEWSLETTER_ACTION` to the form endpoint supplied by the newsletter provider.
- `NEXT_PUBLIC_TINA_CLIENT_ID` to the TinaCloud project client ID.
- `TINA_TOKEN` to the TinaCloud read-only token.
- `NEXT_PUBLIC_TINA_BRANCH` optionally overrides the content branch; Netlify's `HEAD` value is otherwise used, falling back to `main`.

## Production

Connect the GitHub repository and `main` branch to TinaCloud, then invite the editors who should have access. In Netlify, set `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN`, use `npm run build` as the build command, and publish `out/`.

`npm run build` builds the static Tina admin and then produces the fully static site in `out/`. A save in TinaCloud commits the MDX or media change to GitHub, which triggers the normal Netlify deployment.
