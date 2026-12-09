import { head, header, footer, esc } from "../layout.mjs";

// /organisations/ — brief 3.7. No prices on this page.
export const path = "/organisations/";

const interests = [
  ["interest_gift", "A gift for one colleague (baby shower or birth)"],
  ["interest_copies", "Copies for women going on or returning from leave"],
  ["interest_sessions", "One-to-one sessions"],
  ["interest_circle", "Places in The Mum Circle for senior women"],
];
const ranges = ["1–10", "11–30", "31–100", "100+"];

export function render() {
  return `${head({
    title: "For organisations — The Mum Circle",
    // DRAFT COPY (meta description)
    description: "The Matrescence OS for women going on or returning from maternity leave, with optional one-to-one sessions and places in The Mum Circle for senior women.",
    path,
    ogImage: "/assets/img/og-organisations.png",
  })}
<body>
  ${header()}

  <section class="hero org-hero">
    <div class="container hero-seq">
      <p class="eyebrow">For organisations</p>
      <!-- DRAFT COPY (positioning line from the brief) --><h1 class="org-title">Most return-to-work support gives a woman a handful of sessions. The Matrescence OS gives her a structure for the months in between.</h1>
      <!-- DRAFT COPY --><p class="subtitle">For HR, people and diversity leaders supporting women through pregnancy, maternity leave and the return to work.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="center">What we offer</h2>
      <ul class="offer-list">
        <!-- DRAFT COPY --><li><span class="small-caps">The guide</span><p>The Matrescence OS for each woman going on or returning from maternity leave, licensed in blocks.</p></li>
        <!-- DRAFT COPY --><li><span class="small-caps">Optional</span><p>One 30-minute Integration Session per woman, applying the framework to her own circumstances.</p></li>
        <!-- DRAFT COPY --><li><span class="small-caps">For senior women</span><p>Company-sponsored places in The Mum Circle, the private membership.</p></li>
      </ul>
      <p class="pull org-gift">It also works as the organisation's gift at a baby shower or a birth: something for her, when everything else is for the baby.</p>
    </div>
  </section>

  <div class="divider" aria-hidden="true"><span>—</span><span class="dot">·</span><span>—</span></div>

  <section class="section">
    <div class="container">
      <h2 class="center">What the guide is</h2>
      <p>A structured advisory guide for pregnancy and the first year of motherhood. Written for women who have built something serious.</p>
      <p><em>Support. Systems. Integration. Identity.</em> The four arenas of matrescence, mapped, with a 90-day path from stabilising to redesigning to sustaining, and sixty sentences she can use word for word.<!-- DRAFT COPY (second sentence) --></p>
      <p class="pull">It is not encouragement. It is infrastructure.</p>
      <p class="org-note">Licensing and programme terms are arranged directly.</p>
    </div>
  </section>

  <section class="section enquiry" id="enquire" aria-labelledby="enquire-title">
    <div class="container">
      <!-- DRAFT COPY --><h2 id="enquire-title" class="center">Start a conversation</h2>
      <form class="tmc-form" name="organisation-enquiry" method="POST" action="/organisations/thank-you/" data-netlify="true" netlify-honeypot="company_url">
        <input type="hidden" name="form-name" value="organisation-enquiry">
        <input type="hidden" name="source_page" value="/organisations/">
        <p class="hp-field" aria-hidden="true"><label>Leave this empty <input name="company_url" tabindex="-1" autocomplete="off"></label></p>

        <div class="grid-2">
          <p class="field"><label for="org-name">Name</label><input id="org-name" name="name" autocomplete="name" required></p>
          <p class="field"><label for="org-role">Role</label><input id="org-role" name="role" autocomplete="organization-title" required></p>
          <p class="field"><label for="org-org">Organisation</label><input id="org-org" name="organisation" autocomplete="organization" required></p>
          <p class="field"><label for="org-country">Country</label><input id="org-country" name="country" autocomplete="country-name" required></p>
          <p class="field full"><label for="org-email">Work email</label><input id="org-email" name="email" type="email" autocomplete="email" required></p>
        </div>

        <fieldset class="field">
          <!-- DRAFT COPY --><legend>What you are interested in <span class="hint">(tick any)</span></legend>
          ${interests.map(([n, l]) => `<label class="consent"><input type="checkbox" name="${n}" value="yes"> <span>${esc(l)}</span></label>`).join("\n          ")}
        </fieldset>

        <fieldset class="field">
          <!-- DRAFT COPY --><legend>Approximately how many women take maternity leave each year? <span class="hint">(optional)</span></legend>
          <div class="choice-row">
            ${ranges.map((r) => `<label class="pill"><input type="radio" name="women_per_year" value="${r}"> <span>${r}</span></label>`).join("\n            ")}
          </div>
        </fieldset>

        <p class="field"><!-- DRAFT COPY --><label for="org-current">What you currently offer <span class="hint">(optional)</span></label><textarea id="org-current" name="current_offer" rows="3"></textarea></p>
        <p class="field"><label for="org-message">Message <span class="hint">(optional)</span></label><textarea id="org-message" name="message" rows="4"></textarea></p>

        <!-- DRAFT COPY --><div class="cta-wrap left"><button type="submit" class="cta">Send the enquiry</button></div>
      </form>
    </div>
  </section>

  ${footer()}`;
}

export const thankYou = {
  path: "/organisations/thank-you/",
  render: () => `${head({ title: "Thank you — The Mum Circle", description: "Your enquiry has been received.", path: "/organisations/thank-you/", noindex: true })}
<body>
  ${header()}
  <main class="simple">
    <!-- DRAFT COPY --><h1>Thank you.</h1>
    <!-- DRAFT COPY --><p>Your enquiry has reached Stavroula, who reads every one herself and will reply to you personally.</p>
    <p class="links"><a href="/organisations/">Back to For organisations</a><a href="/">The Mum Circle</a></p>
  </main>
  ${footer()}`,
};
