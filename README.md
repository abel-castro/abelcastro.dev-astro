# abelcastro.dev

Source of [abelcastro.dev](https://abelcastro.dev): home page and blog in one static
[Astro](https://astro.build) site, hosted on Vercel.

It replaces the Django backend ([abelcastro.dev](https://github.com/abel-castro/abelcastro.dev))
and the Next.js frontend ([abelcastro.dev-next](https://github.com/abel-castro/abelcastro.dev-next)).
There is no server, database or API.

## Structure

```
src/
  content/
    blog/*.mdx            one file per post, the file name is the slug
    projects/*.md         one file per project card on the home page
  content.config.ts       frontmatter schema, checked at build time
  pages/
    index.astro           hero, about, latest posts, projects
    privacy-policy.md
    blog/[...page].astro  post list with pagination (/blog, /blog/2, ...)
    blog/[slug].astro     single post
    blog/tags/            tag list and one page per tag
    rss.xml.ts
  components/  layouts/  lib/  styles/
public/images  public/videos
tests/e2e                 Playwright tests
tests/fixtures/blog       posts used only by the e2e tests
scripts/check-slugs.mjs   checks that every old post URL works on the new site
```

## Commands

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `pnpm install`         | Install dependencies                                          |
| `pnpm dev`             | Dev server on http://localhost:4321 (shows drafts)            |
| `pnpm check`           | Type check and content schema check                           |
| `pnpm build`           | Build the site into `dist/` (drafts are left out)             |
| `pnpm preview`         | Serve `dist/`                                                 |
| `pnpm build:fixtures`  | Build with the posts from `tests/fixtures/blog`               |
| `pnpm test:e2e`        | Run the Playwright tests (run `pnpm build:fixtures` first)    |
| `pnpm check:slugs URL` | Check that every post of the old API returns 200 on `URL`     |

Mermaid diagrams are rendered in the browser of the visitor. Until a diagram is
ready, the page shows a skeleton box in its place (see `src/styles/global.css`).
To render them to SVG at build time instead, set `MERMAID_STRATEGY=inline-svg`.
That build needs Chromium:

```bash
pnpm exec playwright install chromium
```

## Writing a post

Add `src/content/blog/<slug>.mdx`:

```mdx
---
title: My new post
date: 2026-12-18
description: One or two sentences. Used as the meta description (max 320 characters).
tags:
  - astro
draft: true
---

Text in Markdown. Code blocks are highlighted, ```mermaid blocks become diagrams.

<Video src="/videos/demo.mp4" />
```

- Images go to `public/images/blog/`, videos to `public/videos/`.
- While `draft: true` is set, the post is only shown in `pnpm dev`.
- Set `draft: false` and merge to `main`. Vercel publishes it.

## Deployment

Vercel builds the site with the settings in `vercel.json`. No adapter is needed.
`cleanUrls` serves `/blog/my-post` from `blog/my-post.html`.

To render the Mermaid diagrams at build time on Vercel, set the environment variable
`MERMAID_STRATEGY=inline-svg` in the Vercel project and change the build command to
`pnpm exec playwright install chromium && pnpm build`.
