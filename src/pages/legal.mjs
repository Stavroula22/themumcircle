import { readFileSync } from "node:fs";
import { head, header, footer } from "../layout.mjs";

// Legal wording is carried over unchanged for now; it is rewritten for the new offers in step 3.
// The DIFC governing-law clause in the terms is flagged for lawyer review and left as it is.
const pages = [
  { slug: "privacy", title: "Privacy Policy — The Mum Circle", description: "How The Mum Circle collects, uses and protects personal information." },
  { slug: "terms", title: "Terms of Service — The Mum Circle", description: "Terms for The Matrescence OS and other products offered through themumcircle.com." },
  { slug: "refunds", title: "Refund Policy — The Mum Circle", description: "The 14-day refund policy for The Matrescence OS." },
];

export default pages.map(({ slug, title, description }) => ({
  path: `/${slug}/`,
  render() {
    const body = readFileSync(new URL(`./legal/${slug}.body.html`, import.meta.url), "utf8");
    return `${head({ title, description, path: `/${slug}/` })}
<body>
  ${header()}
  <main class="legal-body"><div class="container">
    ${body}
  </div></main>
  ${footer()}`;
  },
}));
