# Darshit N | Portfolio

My [portfolio](https://darshit-portfolio-one.vercel.app) features LAN Chess, Agent Workbench and Foundry. It includes an interactive chess clock, campus highlights and learning goals. I used AI assistance to develop the site and projects.

## Development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

## Production

Run `npm run build` to type-check and build the site. Run `node --test scripts/test-portfolio.mjs` to check the build and contact handler without sending email. Use `npm run preview` to inspect the static build.

Deploy the repository root on Vercel to include the contact API. Static previews use Gmail or the visitor’s email app. See [release notes](RELEASE.md) for environment settings. Never commit provider credentials.
