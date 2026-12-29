# Darshit N · Portfolio

## Build

Use Node.js 22.12 or newer. Run `npm ci` and `npm run build` from the project root. The build runs TypeScript checks before Vite creates `dist/`. Use `npm run preview` for the static site. The standalone HTML preview also works offline.

## Publishing and email

For the canonical URL and social image, Vite uses SITE_URL or VERCEL_PROJECT_PRODUCTION_URL at build time. Set SITE_URL to your public HTTPS origin if you use a custom domain. Without either value, the build keeps relative image paths and omits the canonical URL. The share image is public/darshit-share.jpg.

This is a static site. Visitors can email Darshit, copy the address or use LinkedIn. No email service or server function is required.

## Editing

- `src/data/site.ts` contains the introduction, campus highlights, contact details and labels.
- `src/data/projects.ts` contains the three selected projects and the chess clock text.
- `src/data/stack.ts` contains the technology groups and usage notes.
- `public/Darshit-N-Resume.pdf` supplies the linked résumé. The academic and competition details were checked against this document. It also lists earlier projects.

## Local review

- The release passed a clean production build and browser checks across eight widths from 320 to 1440 CSS pixels.
- An earlier local Lighthouse mobile run scored 98 for performance and 100 for accessibility, best practices and SEO. These are historical lab results.
- The page uses responsive WebP previews. Full originals load when enlarged. The standalone preview embeds the images for offline use.
- Automated axe checks reported no violations on the desktop, dark, mobile, About, clock, and screenshot states. Keyboard focus, dialog dismissal, reduced motion, navigation and enlarged text were also exercised. These checks do not establish full WCAG conformance.
