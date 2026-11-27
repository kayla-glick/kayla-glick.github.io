# kayla-glick.github.io

Personal site for Kayla Glick, built with React, TypeScript, Vite, Sass and Bootstrap.

## Development

```sh
npm install
npm run dev       # local dev server with hot reload
npm run build     # type-check and build to ./build
npm run preview   # serve the production build locally
```

## Deploying

```sh
npm run deploy
```

Builds the site and publishes `./build` to the `gh-pages` branch, which GitHub Pages serves.

## Where things live

- `src/data.ts`: jobs and projects shown on the page
- `src/components/`: page sections and shared components
- `src/assets/stylesheets/`: styles
  - `_variables.scss`: colours, spacing, breakpoints and other design tokens
  - `_mixins.scss`: breakpoint helpers (`up`, `down`)
  - `_bootstrap.scss`: loads Bootstrap. This is the one file that still uses `@import`, because Bootstrap 5's Sass isn't compatible with `@use`.
  - `components/`: one stylesheet per section
- `public/`: static files copied as-is, including the resume PDF
