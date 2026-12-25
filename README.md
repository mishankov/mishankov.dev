# mishankov.dev

Personal site built with Astro. The English homepage lists selected projects. The Russian introduction lives at `/ru/`.

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` to build the static site and check the output. Run `npm run preview` to inspect the build. Static files go into `dist/`.

## Publish an article

Keep drafts outside the public repository. Add an approved Markdown file at `src/pages/writing/my-article.md` with front matter like this.

```yaml
---
layout: ../../layouts/Article.astro
title: "Article title"
description: "Short summary for readers."
date: "2026-12-26"
---
```

Every Markdown file there becomes a public page. The homepage and RSS feed at `/rss.xml` pick it up automatically. Use a quoted ISO date.

Edit project links in `src/data/projects.ts` and public talk links in `src/data/talks.ts`. Writing and talks appear once they have entries.

Deployment is separate from this repository. Building the site requires no private repository or external service credentials.
