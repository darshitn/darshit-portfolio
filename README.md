# Darshit N | Portfolio

A React and TypeScript portfolio featuring LAN Chess, RecoverAI and Agent Workbench. Project descriptions and links live in `src/data/`. Screenshots, video and fonts live in `src/assets/`.

## Development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

## Production

Run `npm run build` to type-check the site and build it with Vite. Use `npm run preview` to inspect the result. Publish the contents of `dist/` at the site root.

After building, run `node scripts/package-preview.mjs` to generate an offline HTML preview. The Windows gallery checks in `scripts/test-gallery.mjs` require Microsoft Edge.
