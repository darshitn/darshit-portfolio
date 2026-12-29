// Build with Vite first. The preview opens from disk and keeps its project artwork and fonts offline.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(process.argv[2] ?? "dist");
const mime = { mp4: "video/mp4", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml", woff2: "font/woff2", woff: "font/woff" };
function inlineFile(url) {
  const file = path.join(dist, url);
  const ext = path.extname(file).slice(1);
  return "data:" + mime[ext] + ";base64," + fs.readFileSync(file).toString("base64");
}
let html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
html = html.replace(/<link rel="preload"[^>]+>/g, "");
html = html.replace(/<script\b[^>]*src="([^"]+\.js)"[^>]*><\/script>/g, (_, url) => {
  const script = fs.readFileSync(path.join(dist,url),"utf8")
    .replaceAll("/favicon.svg", inlineFile("favicon.svg"))

    .replaceAll("/Darshit-N-Resume.pdf", "data:application/pdf;base64," + fs.readFileSync(path.join(dist,"Darshit-N-Resume.pdf")).toString("base64"))
    .replace(/\/assets\/[\w.-]+\.(png|jpg|jpeg|webp|svg|mp4)\b/g, inlineFile)
    .replace(/<\/script/gi, "<\\/script");
  return '<script type="module">' + script + "</script>";
});
html = html.replace(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g, (_, url) => {
  const css = fs.readFileSync(path.join(dist,url),"utf8")
    .replace(/url\((["']?)(\/assets\/[\w.-]+)\1\)/g, (_match, _quote, asset) => "url(" + inlineFile(asset) + ")");
  return "<style>" + css + "</style>";
});
html = html.replace('href="/favicon.svg"', 'href="' + inlineFile("favicon.svg") + '"');
html = html.replace('data-motion-module="/assets/motion/motion.js"', () =>
  'data-motion-module="data:text/javascript;base64,' + fs.readFileSync(path.join(dist, "assets/motion/motion.js")).toString("base64") + '"'
);
const notices = ["@fontsource-variable/bricolage-grotesque", "@fontsource-variable/instrument-sans", "@fontsource/ibm-plex-mono"].map(name =>
  fs.readFileSync(path.resolve("node_modules", name, "LICENSE"), "utf8")
);
for(const face of ["familjen-grotesk","source-sans-3","host-grotesk"]) notices.push(fs.readFileSync("src/assets/"+face+"-LICENSE.txt","utf8"));
html = html.replace("</html>", () => "<!-- Bundled font licenses\n" + notices.join("\n\n") + "\n-->\n</html>");
fs.mkdirSync("output", { recursive: true });
fs.writeFileSync("output/Darshit-N.html", html);
console.log("Saved output/Darshit-N.html");

