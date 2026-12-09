import site from "../config/site.js";
import commerce from "../config/commerce.js";
import { head, header, footer, ring } from "../layout.mjs";

export const path = "/";

function pathCard({ label, title, price, body, href, action, live, soon }) {
  return `<li class="path">
        <p class="path-label">${label}</p>
        <h3><span class="path-title">${title}</span></h3>
        <p class="path-price">${price}</p>
        ${body}
        ${live
          ? `<a class="path-link" href="${href}"><span class="label">${action}</span><span class="arrow" aria-hidden="true">→</span></a>`
          : `<!-- DRAFT COPY --><p class="path-soon">${soon}</p>`}
      </li>`;
}

export function render() {
  const bookAction = commerce.LIVE ? "Get The Matrescence OS" : "Read about the guide";
  return `${head({
    title: "The Mum Circle — For women who lead, through pregnancy and early motherhood",
    // DRAFT COPY (meta description)
    description: "Motherhood isn't just a life event. For women who lead, it's a leadership transition. A guide, a session and a private membership for pregnancy and the first years.",
    path: "/",
    ogImage: "/assets/img/og-home.png",
  })}
<body>
  ${header()}

  <section class="hero home-hero">
    <div class="container hero-seq">
      ${ring({ cls: "ring-hero", main: 1.2, accent: 0.6, draw: true })}
      <h1>Motherhood isn't just a life event. For women who lead, it's a leadership transition.</h1>
      <p class="features">Founders · Executives · Operators</p>
      <!-- DRAFT COPY --><p class="hero-support">You have run teams, built companies and carried serious responsibility for years. Early motherhood adds to that load, often without the help at home, the flexible employer or the sleep that most advice quietly assumes. Everything here is designed for the life you actually have.</p>
    </div>
  </section>

  <section class="section home-what" id="what-this-is">
    <div class="container">
      <p class="eyebrow center">Private by design</p>
      <h2>What this is</h2>
      <p>Most women are taught to prepare for business growth — not for the motherhood transition. The hidden costs reveal themselves later. We design support, systems, and rhythm earlier.</p>
      <p class="pull">"We don't perform here. We don't fix. We design."</p>
    </div>
  </section>

  <section class="paths" aria-labelledby="paths-title">
    <!-- DRAFT COPY --><h2 id="paths-title" class="center">Three ways in</h2>
    <ul class="paths-grid">
      ${pathCard({
        label: "Start free",
        title: "The 7-Day Stabiliser",
        price: "Free",
        // Verbatim from the Stabiliser itself (matches what she downloads).
        body: `<p>When everything feels too much, this is where you start.</p>
        <p>One move. Seven days. That is enough.</p>`,
        href: "/stabiliser/",
        action: "Get the Stabiliser",
        live: site.live.stabiliser,
        soon: "Available shortly",
      })}
      ${pathCard({
        label: "The guide",
        title: "The Matrescence OS",
        price: `${commerce.prices.ebook}, one time`,
        body: `<p>A structured advisory guide for pregnancy and the first year of motherhood. Written for women who have built something serious.</p>`,
        href: "/matrescence-os/",
        action: bookAction,
        live: true,
      })}
      ${pathCard({
        label: "Private membership",
        title: "The Mum Circle",
        price: "By application",
        body: `<p>A quiet room for high-achieving women navigating matrescence as a high-stakes transition.</p>
        <!-- DRAFT COPY --><p>Six founding places.</p>`,
        href: "/circle/",
        action: "Request a private invitation",
        live: site.live.circle,
        soon: "Applications open shortly",
      })}
    </ul>
  </section>

  <section class="two-people">
    <p>Giving birth is meeting two new people — your child, and the woman who arrives on the other side of having her.</p>
  </section>

  ${footer()}`;
}
