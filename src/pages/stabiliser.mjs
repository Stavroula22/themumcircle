import site from "../config/site.js";
import { head, header, footer } from "../layout.mjs";

// /stabiliser/ — brief 3.2. Free, no purchase. Delivery does not depend on the marketing box.
// Lines in <blockquote>/quotes are verbatim from the Stabiliser itself (book pages 13–18).
export const path = "/stabiliser/";

export function render() {
  return `${head({
    title: "The 7-Day Stabiliser — The Mum Circle",
    // DRAFT COPY (meta description; first sentence is from the Stabiliser)
    description: "When everything feels too much, this is where you start. The 7-Day Stabiliser, free, from The Matrescence OS.",
    path,
    ogImage: "/assets/img/og-stabiliser.png",
  })}
<body>
  ${header()}

  <section class="hero stab-hero">
    <div class="container hero-seq">
      <p class="eyebrow">Free · From The Matrescence OS</p>
      <h1>The 7-Day Stabiliser</h1>
      <p class="subtitle">When everything feels too much, this is where you start.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <p>You will not build a perfect life this week. You will not solve the transition. You will choose one thing — one support to ask for, one rhythm to protect, one sentence to release, one boundary to hold — and you will do it for seven days.</p>
      <p class="pull">One move. Seven days. That is enough.</p>
      <!-- DRAFT COPY --><p>It is the opening section of The Matrescence OS, given here in full, with a blank template you can print or fill in each time you begin a new seven-day cycle.</p>
    </div>
  </section>

  <section class="section stab-form" id="get-it" aria-labelledby="get-title">
    <div class="container">
      <!-- DRAFT COPY --><h2 id="get-title" class="center">Get the Stabiliser</h2>
      <form class="tmc-form" name="stabiliser" method="POST" action="/stabiliser/thank-you/" data-netlify="true" netlify-honeypot="company_url">
        <input type="hidden" name="form-name" value="stabiliser">
        <input type="hidden" name="source_page" value="/stabiliser/">
        <p class="hp-field" aria-hidden="true"><label>Leave this empty <input name="company_url" tabindex="-1" autocomplete="off"></label></p>
        <div class="grid-2">
          <p class="field"><label for="st-name">First name <span class="hint">(optional)</span></label><input id="st-name" name="first_name" autocomplete="given-name"></p>
          <p class="field"><label for="st-email">Email</label><input id="st-email" name="email" type="email" autocomplete="email" required></p>
        </div>
        <!-- DRAFT COPY --><label class="consent"><input type="checkbox" name="marketing_consent" value="yes"> <span>Also send me occasional letters from The Mum Circle. You can stop them at any time.</span></label>
        <!-- DRAFT COPY --><p class="form-note">The download opens on the next page, whether or not you tick the box. Nothing to buy.</p>
        <div class="cta-wrap left"><button type="submit" class="cta">Get the Stabiliser</button></div>
      </form>
    </div>
  </section>

  ${footer()}`;
}

export const thankYou = {
  path: "/stabiliser/thank-you/",
  render: () => `${head({ title: "Your Stabiliser — The Mum Circle", description: "Download The 7-Day Stabiliser.", path: "/stabiliser/thank-you/", noindex: true })}
<body>
  ${header()}
  <main class="simple">
    <!-- DRAFT COPY --><h1>Here it is.</h1>
    <!-- DRAFT COPY --><p>The 7-Day Stabiliser, as a PDF. Save it somewhere you will find it again on a hard week.</p>
    <div class="cta-wrap"><a class="cta" href="${site.stabiliserPdf}" download>Download the Stabiliser (PDF)</a></div>
    <p class="quiet-invite"><!-- approved wording, 9 Dec 2026 -->When you are ready for more than one move at a time, the Stabiliser is from the first part of <a href="/matrescence-os/">The Matrescence OS</a>.</p>
  </main>
  ${footer()}`,
};
