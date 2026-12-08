import { head, header, footer } from "../layout.mjs";

export default [
  {
    path: "/waitlist/thank-you/",
    render: () => `${head({ title: "Thank you — The Mum Circle", description: "Your email is on the list for The Matrescence OS.", path: "/waitlist/thank-you/", noindex: true })}
<body>
  ${header()}
  <main class="simple">
    <!-- DRAFT COPY --><h1>Thank you.</h1>
    <!-- DRAFT COPY --><p>The link to The Matrescence OS reaches you the day it opens. Until then, nothing else arrives from us unless you asked for it.</p>
    <p class="links"><a href="/matrescence-os/">Back to the guide</a><a href="/">The Mum Circle</a></p>
  </main>
  ${footer()}`,
  },
  {
    path: "/404.html",
    render: () => `${head({ title: "Page not found — The Mum Circle", description: "This page is not here.", path: "/404.html", noindex: true })}
<body>
  ${header()}
  <main class="simple">
    <!-- DRAFT COPY --><h1>This page is not here.</h1>
    <!-- DRAFT COPY --><p>It may have moved, or the link may be incomplete.</p>
    <p class="links"><a href="/">The Mum Circle</a><a href="/matrescence-os/">The Matrescence OS</a></p>
  </main>
  ${footer()}`,
  },
];
