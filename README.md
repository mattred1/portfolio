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

Deployment: pushing to `main` runs the GitHub Pages workflow in `.github/workflows/nextjs.yml`, which runs `next build` and publishes `out/`.

Project layout:

- `app/` - routes, layout, providers, header and footer
- `components/sections/` - the page sections (intro, projects, work, contact)
- `components/ui/` - reusable animated UI primitives
- `data/` - typed content for projects, work experience and contact links
