# Darshit N | Portfolio

My [portfolio](https://darshit-portfolio-one.vercel.app) features LAN Chess, Agent Workbench and Foundry. It includes an interactive chess clock, campus highlights and learning goals. I used AI assistance to develop the site and projects.

## Development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

## Production

Run `npm run build` to type-check and build the site. Run `node --test scripts/test-portfolio.mjs` to check the built assets. Use `npm run preview` to inspect the static build.

Publish the static build from `dist/`. The contact section uses a standard email link, a copy button and LinkedIn. See [release notes](RELEASE.md) for deployment settings.
