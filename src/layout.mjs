// Shared page parts. Copy marked <!-- DRAFT COPY --> is awaiting Stavroula's approval.
import site from "./config/site.js";

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The approved ring mark (from the live /matrescence-os/ header). One mark everywhere.
const RING_MAIN = "M 32 10 C 44.5 10, 54 19.5, 54 32 C 54 44, 44.5 54, 32 54 C 19.5 54, 10 44.5, 10 32 C 10 20, 19 11, 30 10";
const RING_ACCENT = "M 13 24 C 15 19, 19 14, 25 11";

export function ring({ cls = "logo-mark", main = 1.6, accent = 0.7, draw = false } = {}) {
  return `<svg class="${cls}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path class="r-main" d="${RING_MAIN}"${draw ? ' pathLength="1"' : ""} stroke="currentColor" stroke-width="${main}" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="r-accent" d="${RING_ACCENT}" stroke="currentColor" stroke-width="${accent}" stroke-linecap="round" opacity="0.55"/>
      </svg>`;
}

export function head({ title, description, path, ogImage = "/assets/img/og-home.png", ogType = "website", noindex = false, extraMeta = "" }) {
  const url = site.origin + path;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add("js")</script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${esc(url)}">`}
  <meta property="og:site_name" content="The Mum Circle">
  <meta property="og:title" content="${esc(title.replace(/ — The Mum Circle$/, ""))}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:image" content="${esc(site.origin + ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${extraMeta}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/cormorant-garamond-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/jost-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/tmc.css">
</head>`;
}

export function header() {
  return `<header class="site-header">
    <a href="/" class="logo" aria-label="The Mum Circle, home">
      ${ring()}
      <span class="logo-text">The Mum Circle</span>
    </a>
  </header>`;
}

export function footer({ ref = "" } = {}) {
  const extra = [
    site.live.organisations ? `<li><a href="/organisations/">For organisations</a></li>` : "",
    site.live.gift ? `<li><a href="/gift/">A gift for her</a></li>` : "",
  ].join("");
  return `<footer class="site-footer">
    <a href="/" class="footer-mark" aria-label="The Mum Circle, home">${ring({ cls: "footer-ring", main: 1.6, accent: 0.7 })}<span>The Mum Circle</span></a>
    ${ref}
    <ul class="footer-links">
      ${extra}
      <li><a href="/terms/">Terms</a></li>
      <li><a href="/privacy/">Privacy</a></li>
      <li><a href="/refunds/">Refunds</a></li>
      <li><a href="mailto:${site.email}">${site.email}</a></li>
      <li><a href="${site.linkedin}" rel="noopener">LinkedIn</a></li>
    </ul>
    <p class="footer-legal">© 2026 · ${esc(site.legalLine)}</p>
  </footer>
  <script src="/assets/js/motion.js" defer></script>
</body>
</html>`;
}

// book-waitlist Netlify form (pre-launch only). `source` fills the hidden source_page field.
export function waitlistForm({ source, id, gift = false, lead = null }) {
  const fid = `wl-${id}`;
  return `<form class="waitlist" name="book-waitlist" method="POST" action="/waitlist/thank-you/" data-netlify="true" netlify-honeypot="company_url">
        <input type="hidden" name="form-name" value="book-waitlist">
        <input type="hidden" name="source_page" value="${esc(source)}">
        <p class="hp-field" aria-hidden="true"><label>Leave this empty <input name="company_url" tabindex="-1" autocomplete="off"></label></p>
        ${gift ? "" : '<input type="hidden" name="is_gift" value="no">'}
        <!-- DRAFT COPY --><p class="pre-launch">${lead || "The Matrescence OS opens shortly. Leave your email and the link reaches you the day it does."}</p>
        <label class="field-label" for="${fid}-email">Your email</label>
        <div class="row">
          <input id="${fid}-email" name="email" type="email" autocomplete="email" required>
          <!-- DRAFT COPY --><button type="submit" class="cta">Send me the link</button>
        </div>
        ${gift ? `<label class="consent"><input type="checkbox" name="is_gift" value="yes"> <span>I'm buying this as a gift</span></label>` : ""}
        <!-- DRAFT COPY --><label class="consent"><input type="checkbox" name="marketing_consent" value="yes"> <span>Also send me occasional letters from The Mum Circle. You can stop them at any time.</span></label>
        <p class="note">First to know when it opens. No noise, no spam.</p>
      </form>`;
}
