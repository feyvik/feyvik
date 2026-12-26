// Runs after `vite build`. Saves every page as ready-made HTML, so visitors
// see it straight away instead of waiting for the JavaScript.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { PAGES, renderPage } from "../dist-ssr/prerender.js";

const template = readFileSync("dist/index.html", "utf8");
const assets = readdirSync("dist/assets");

// Unknown addresses get this empty page (see vercel.json).
writeFileSync("dist/app.html", template);

// Load the main fonts early.
const fontLinks = [
  "bricolage-grotesque-latin-opsz",
  "geist-latin-wght",
  "geist-mono-latin-wght",
]
  .map((name) => assets.find((file) => file.startsWith(name)))
  .map(
    (file) =>
      `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
  )
  .join("\n    ");

// Put the CSS inside the page so the browser doesn't wait for another file.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
const css = readFileSync(`dist${cssLink[1]}`, "utf8");

const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const [path, page] of Object.entries(PAGES)) {
  const { html, styles } = renderPage(path);

  const output = template
    .replace(/<title>.*<\/title>/, () => `<title>${escape(page.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      () => `<meta name="description" content="${escape(page.description)}" />`
    )
    .replace(cssLink[0], () => `${fontLinks}\n    <style>${css}</style>${styles}`)
    // The page is already visible, so let images and fonts go first.
    .replace('<script type="module"', '<script type="module" fetchpriority="low"')
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, output);
  console.log(`prerendered ${path}`);
}
