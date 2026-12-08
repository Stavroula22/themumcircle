import commerce from "../config/commerce.js";
import { head, header, footer, waitlistForm, esc } from "../layout.mjs";

// /gift/ — brief 3.8. Written to the giver, about her.
// Tone guard: nothing here may imply that she is struggling or needs fixing.
export const path = "/gift/";

export function render() {
  const live = commerce.LIVE;
  return `${head({
    title: "A gift for the woman becoming a mother — The Mum Circle",
    // DRAFT COPY (meta description; built from the approved hero lines)
    description: "Everyone thinks about what the baby will need. This is something for her: The Matrescence OS, a structured guide to what changes when a woman becomes a mother.",
    path,
    ogImage: "/assets/img/og-gift.png",
  })}
<body>
  ${header()}

  <section class="hero gift-hero">
    <div class="container hero-seq">
      <h1>A gift for the woman becoming a mother.</h1>
      <p class="subtitle">Everyone thinks about what the baby will need. This is something for her.</p>
      <p class="audience">A structured guide to what changes when a woman becomes a mother: her support, her work, her relationships and her sense of who she is.</p>
    </div>
  </section>

  <section class="two-people">
    <p>Giving birth is meeting two new people — your child, and the woman who arrives on the other side of having her.</p>
  </section>

  <section class="section when" aria-labelledby="when-title">
    <div class="container">
      <h2 id="when-title" class="center">When to give it</h2>
      <ul class="when-list">
        <li>At a baby shower, as the one gift that is for her.</li>
        <li>In the weeks after the birth, when the visits, the questions and the gifts are for the baby. She is asked how the baby is sleeping, and rarely how she is.</li>
        <li>From a team, to a colleague going on leave.</li>
      </ul>
      <p class="small-link">Giving it on behalf of an organisation? <a href="/organisations/">See For organisations.</a></p>
    </div>
  </section>

  <div class="divider" aria-hidden="true"><span>—</span><span class="dot">·</span><span>—</span></div>

  <section class="section">
    <div class="container">
      <h2 class="center">What she receives</h2>
      <!-- DRAFT COPY --><p>${live
        ? "The Matrescence OS as a digital guide, delivered by email and easy to read on a phone."
        : "The Matrescence OS as a digital guide, easy to read on a phone, a tablet or a laptop."}</p>
      <ul class="offer-list">
        <!-- DRAFT COPY --><li><span class="small-caps">The Four Pillars</span><p>Support, systems, integration and identity: the four areas of her life that change, each with its own structure.</p></li>
        <!-- DRAFT COPY --><li><span class="small-caps">The 90-Day Design Path</span><p>Stabilise, redesign, sustain: a sequence that gives the first months a shape of her own choosing.</p></li>
        <!-- DRAFT COPY --><li><span class="small-caps">The Scripts Library</span><p>Sixty sentences she can use word for word, with her partner, her team, her clients, her family and herself.</p></li>
      </ul>
    </div>
  </section>

  <section class="section gift-how" id="give" aria-labelledby="how-title">
    <div class="container">
      <h2 id="how-title" class="center">How the gift works</h2>
      ${live
        ? `<!-- DRAFT COPY --><p>You receive the guide and a simple gift note to forward or print, with space for your own message.</p>
      <div class="cta-wrap"><a href="${esc(commerce.checkout.ebook)}" class="cta" data-checkout="ebook">Give The Matrescence OS — €97</a></div>`
        : waitlistForm({
            source: "/gift/",
            id: "gift",
            gift: true,
            // DRAFT COPY
            lead: "The Matrescence OS opens shortly. Leave your email and the link reaches you the day it does. When it opens, the gift comes with a simple note you can forward or print, with space for your own message.",
          })}
    </div>
  </section>

  <section class="section faq">
    <div class="container">
      <h2>Frequently asked</h2>
      <div class="faq-item">
        <p class="q">Is it a printed book?</p>
        <!-- DRAFT COPY --><p class="a">${live ? "No. It is a digital guide, delivered immediately." : "No. It is a digital guide, readable on a phone, a tablet or a laptop."}</p>
      </div>
      <div class="faq-item">
        <p class="q">Is it right for someone who is still pregnant?</p>
        <!-- DRAFT COPY --><p class="a">Yes. It is written for late pregnancy through the first year.</p>
      </div>
    </div>
  </section>

  ${footer()}`;
}
