# Darshit N · Portfolio

## Build

Use Node.js 22.12 or newer. Run `npm ci` and `npm run build` from the project root. The build runs TypeScript checks before Vite creates `dist/`. Use `npm run preview` for the static site. The standalone HTML preview also works offline.

## Publishing and email

For the canonical URL and social image, Vite uses SITE_URL or VERCEL_PROJECT_PRODUCTION_URL at build time. Set SITE_URL to your public HTTPS origin if you use a custom domain. Without either value, the build keeps relative image paths and omits the canonical URL. The share image is public/darshit-share.jpg.

The source package includes a Vite frontend and a Vercel function in `api/contact.js`. Deploy from the project root to include the function. Static previews offer Gmail in the browser, the default email app, and a copy option. Visitors review and send drafts themselves.

Direct sending needs the three server-side values in `.env.example`. Configure `RESEND_API_KEY`, a verified sender in `CONTACT_FROM`, and the portfolio inbox in `CONTACT_TO`. Keep secrets outside public files and version control. After configuring the deployment, confirm that GET `/api/contact` returns an enabled response. Submit one authorized test message and check the destination inbox. An accepted API request alone does not establish inbox delivery.

## Editing

- `src/data/site.ts` contains the introduction, campus highlights, contact details and labels.
- `src/data/projects.ts` contains the three selected projects and the chess clock text.
- `src/data/stack.ts` contains the technology groups and usage notes.
- `public/Darshit-N-Resume.pdf` supplies the linked résumé. The academic and competition details were checked against this document. It also lists earlier projects.

## Local review

- The release passed a clean production build and browser checks across eight widths from 320 to 1440 CSS pixels.
- An earlier local Lighthouse mobile run scored 98 for performance and 100 for accessibility, best practices and SEO. These are historical lab results.
- The page uses responsive WebP previews. Full originals load when enlarged. The standalone preview embeds the images for offline use.
- Automated axe checks reported no violations on the desktop, dark, mobile, About, clock, screenshot and form-error states. Keyboard focus, dialog dismissal, reduced motion, navigation, form validation and enlarged text were also exercised. These checks do not establish full WCAG conformance.
- The contact form and server function were tested together with a simulated email provider. Live delivery and physical-device testing remain unverified.

