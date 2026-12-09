// Builds dist/ from src/. No dependencies: run `node build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import site from "./src/config/site.js";
import commerce from "./src/config/commerce.js";
import * as home from "./src/pages/home.mjs";
import * as book from "./src/pages/matrescence-os.mjs";
import legal from "./src/pages/legal.mjs";
import utility from "./src/pages/utility.mjs";
import * as orgs from "./src/pages/organisations.mjs";
import * as gift from "./src/pages/gift.mjs";
import * as stab from "./src/pages/stabiliser.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");

// Guard: a live purchase button must never point at "#" or an empty link.
if (commerce.LIVE) {
  for (const [k, url] of Object.entries(commerce.checkout)) {
    if (k !== "membership" && !/^https:\/\//.test(url)) throw new Error(`commerce.LIVE is true but checkout.${k} is not an https URL`);
  }
}

const pages = [home, book, stab, stab.thankYou, orgs, orgs.thankYou, gift, ...legal, ...utility];

if (existsSync(dist)) rmSync(dist, { recursive: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, "static"), dist, { recursive: true });

// One stylesheet: the live book page CSS, then the site layer.
const css = readFileSync(join(root, "static/assets/css/base-from-live.css"), "utf8") + "\n" +
            readFileSync(join(root, "static/assets/css/site.css"), "utf8");
writeFileSync(join(dist, "assets/css/tmc.css"), css);
rmSync(join(dist, "assets/css/base-from-live.css")); rmSync(join(dist, "assets/css/site.css"));

for (const p of pages) {
  // Internal review markers stay in the source files but are not published.
  const html = p.render().replace(/<!-- DRAFT COPY[^>]*-->/g, "");
  if (/href="#"|href="#buy"/.test(html)) throw new Error(`Dead link on ${p.path}`);
  const out = p.path.endsWith(".html") ? join(dist, p.path) : join(dist, p.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

// Sitemap: public pages only (no thank-you pages, no 404, nothing unlisted).
const listed = ["/", "/matrescence-os/", "/stabiliser/", "/gift/", "/organisations/", "/privacy/", "/terms/", "/refunds/"];
writeFileSync(join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  listed.map((u) => `  <url><loc>${site.origin}${u}</loc></url>`).join("\n") + `\n</urlset>\n`);

writeFileSync(join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /waitlist/thank-you/\nDisallow: /organisations/thank-you/\nDisallow: /stabiliser/thank-you/\nDisallow: /thank-you/\n\nSitemap: ${site.origin}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages · LIVE=${commerce.LIVE}`);
