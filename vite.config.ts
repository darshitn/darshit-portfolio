import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", ["SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL"]);
  const host = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    plugins: [react(), tailwindcss(), {
      name: "portfolio-share-url",
      transformIndexHtml(html) {
        if (!host) return html;
        const url = new URL(host.includes("://") ? host : "https://" + host);
        if (url.protocol !== "https:") throw new Error("Use an HTTPS portfolio URL");
        const base = url.origin + "/";
        return {
          html: html.replaceAll('content="/darshit-share.jpg"', 'content="' + base + 'darshit-share.jpg"'),
          tags: [
            { tag: "link", attrs: { rel: "canonical", href: base } },
            { tag: "meta", attrs: { property: "og:url", content: base } },
          ],
        };
      },
    }],
  };
});
