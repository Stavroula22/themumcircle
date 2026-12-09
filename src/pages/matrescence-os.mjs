import { readFileSync } from "node:fs";
import site from "../config/site.js";
import commerce from "../config/commerce.js";
import { head, header, footer, ring, waitlistForm, esc } from "../layout.mjs";

export const path = "/matrescence-os/";

// Motion 7: the Scripts module. ARIA tabs. Without JavaScript every sentence is visible as a list.
function scriptsModule(scripts) {
  if (!scripts || !scripts.length) return "";
  const tabs = scripts.map((s, i) =>
    `<button type="button" role="tab" id="st-${i}" aria-controls="sp-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(s.tab)}</button>`).join("");
  const panels = scripts.map((s, i) =>
    `<div class="scripts-panel${i === 0 ? " is-active" : ""}" role="tabpanel" id="sp-${i}" aria-labelledby="st-${i}" tabindex="0">
          <p class="scripts-for">For ${esc(s.tab)}:</p>
          <blockquote class="script-quote">“${esc(s.text)}”</blockquote>
        </div>`).join("\n        ");
  return `<div class="scripts" data-scripts>
        <p class="scripts-title" id="scripts-title">A sentence for…</p>
        <div class="scripts-tabs" role="tablist" aria-labelledby="scripts-title">${tabs}</div>
        <div class="scripts-panels">
        ${panels}
        </div>
      </div>`;
}

const body = readFileSync(new URL("./matrescence-os.body.html", import.meta.url), "utf8");

export function render() {
  const live = commerce.LIVE;
  const buy = (extra = "") =>
    `<div class="cta-wrap"${extra}><a href="${esc(commerce.checkout.ebook)}" class="cta" data-checkout="ebook">Read it tonight — €97</a></div>`;

  const slots = {
    RING_HERO: ring({ cls: "ring-hero", main: 1.2, accent: 0.6, draw: true }),

    HERO_ACTION: live
      ? `<p class="audience">€97 — delivered to your inbox tonight.</p>\n      ${buy()}`
      : `<p class="price-line">€97, one time. A 14-day, no-questions refund.</p>
      ${waitlistForm({ source: "/matrescence-os/ (hero)", id: "hero" })}`,

    CTA_MID: live ? buy() : "",

    EXCERPT: site.bookExcerpt
      ? `<div class="inside-block">
        <p class="script-intro">From the opening pages:</p>
        <blockquote class="script-quote">${esc(site.bookExcerpt)}</blockquote>
      </div>`
      : "<!-- Opening excerpt slot: hidden until the passage is supplied (site.js → bookExcerpt). -->",

    SCRIPT: scriptsModule(site.scripts),

    EXPECT_DELIVERY: live
      ? `<div class="expect-item">
        <span class="small-caps">Immediate delivery</span>
        <p>The Matrescence OS, delivered as a PDF immediately after purchase to your email. Lifetime access. Read it once. Return to it for years.</p>
      </div>`
      : `<div class="expect-item">
        <!-- DRAFT COPY --><span class="small-caps">The guide</span>
        <!-- DRAFT COPY (first sentence; the rest is existing copy) --><p>The Matrescence OS, as a PDF. Lifetime access. Read it once. Return to it for years.</p>
      </div>`,

    FAQ_DELIVERY: live
      ? `<div class="faq-item">
        <p class="q">When will I receive the ebook?</p>
        <p class="a">Immediately after your purchase. The PDF arrives in your inbox within minutes from <a href="mailto:hello@themumcircle.com">hello@themumcircle.com</a>. If you do not see it, please check your spam folder, then write to me directly.</p>
      </div>`
      : `<div class="faq-item">
        <p class="q">When does it open?</p>
        <!-- DRAFT COPY (wording from brief 5.1) --><p class="a">The Matrescence OS opens shortly. Leave your email and the link reaches you the day it does.</p>
      </div>`,

    FAQ_MORE: site.live.circle
      ? `<!-- DRAFT COPY --><p class="a">Membership is by application. You can request a private invitation <a href="/circle/">here</a>.</p>`
      : `<!-- DRAFT COPY --><p class="a">Membership is by application.</p>`,

    PRICE_BODY: `${live ? "" : `<p class="price-note">One time. A 14-day, no-questions refund.</p>`}
    <p class="price-terms"><a href="/refunds/">Refund policy</a> · <a href="/terms/">Terms</a></p>
    ${live ? buy() : waitlistForm({ source: "/matrescence-os/ (price)", id: "price" })}
    <p class="given">Many copies of this book are given — to a daughter, a colleague, a friend entering the season.</p>
    <p class="secondary-links">${site.live.gift ? `<a href="/gift/">Buying it for someone?</a>` : ""}${site.live.gift && site.live.organisations ? `<span class="sep" aria-hidden="true">·</span>` : ""}${site.live.organisations ? `<a href="/organisations/">Buying for a team or programme?</a>` : ""}</p>`,
  };

  let html = body;
  for (const [k, v] of Object.entries(slots)) html = html.split(`{{${k}}}`).join(v);
  if (/\{\{[A-Z_]+\}\}/.test(html)) throw new Error("Unfilled slot on the book page");

  const ref = `<p class="ref">By Stavroula Sarri<br/>Published by <a href="/">The Mum Circle</a><br/><span class="footer-url">themumcircle.com/matrescence-os</span></p>`;

  return `${head({
    title: "The Matrescence OS — The Mum Circle",
    description: "A structured advisory guide for pregnancy and the first year of motherhood. Written for women who have built something serious.",
    path,
    ogImage: "/assets/img/og-book.png",
  })}
<body>
  ${header()}

  ${html}
  ${footer({ ref })}`;
}
