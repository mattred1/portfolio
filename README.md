## About

Created with Next.js 16, React 19, Tailwind CSS v4, and [Motion-Primitives](https://motion-primitives.com). Built with scalability in mind, along with fun animations.

## Features

- Simple, portfolio layout
- Blog support with MDX
- Responsive and accessible design
- [Motion-Primitives](https://motion-primitives.com) for animated components.

## Development

Prerequisites: Node 22 (the version used by the CI and GitHub Pages workflows) and npm.

```bash
npm install
npm run dev
```

Scripts:

- `npm run dev` - start the dev server
- `npm run lint` - run ESLint (`eslint .`)
- `npm run typecheck` - run the TypeScript compiler without emitting (`tsc --noEmit`)
- `npm run format` - format the repo with Prettier (`npm run format:check` only checks)
- `npm run build` - build the site; with `output: 'export'` this produces a static export in `out/`

Writing posts: run `npm run dev`, open <http://localhost:3000/keystatic> and use the Posts collection. [Keystatic](https://keystatic.com) runs in local mode, so it reads and writes `content/*.mdx` on disk (no login, no hosted backend) and uploaded images go under `public/writing/`. Posts start as drafts (visible in dev only); untick Draft to publish, then commit and push. The editor is only registered by the dev server (see `next.config.mjs`), so it never ends up in the static export. `next dev` listens on all network interfaces, and the editor's API can write files, so only edit on a trusted network (or start it with `npx next dev -H localhost`).

Deployment: pushing to `main` runs the GitHub Pages workflow in `.github/workflows/nextjs.yml`, which runs `next build` and publishes `out/`.

Project layout:

- `app/` - routes, layout, providers, header and footer
- `components/sections/` - the page sections (intro, projects, work, contact)
- `components/ui/` - reusable animated UI primitives
- `data/` - typed content for projects, work experience and contact links
