// Site-wide settings.

export default {
  origin: "https://themumcircle.com",
  email: "hello@themumcircle.com",
  linkedin: "https://www.linkedin.com/company/the-mum-circle/",

  // Legal line in every footer (brief 1: the footer may name the selling entity).
  legalLine: "Sold by Stavroula Sarri Advisory L.L.C-F.Z., Meydan Free Zone, Dubai.",

  // Pages that exist yet. Links to a page are only printed once it is true,
  // so the site never links to a page that is not built.
  live: {
    stabiliser: true,      // released 9 Dec 2026
    circle: false,         // step 3
    session: false,        // step 3
    organisations: true,   // step 2
    gift: true,            // step 2
    systemMap: false,      // step 4
  },

  // Book page slots that stay hidden until Stavroula supplies the text (verbatim).
  // Unlisted download: not in navigation, sitemap or any page except /stabiliser/thank-you/. Served with noindex.
  stabiliserPdf: "/files/s7-q4m8t2/The-7-Day-Stabiliser-The-Mum-Circle.pdf",

  bookExcerpt: null,       // opening passage for "From the opening pages:"
  bookScript: null,        // (superseded by the Scripts module below)

  // Scripts module on the book page ("A sentence for…"). Verbatim from the book,
  // supplied by Stavroula on 9 December 2026. Never edit, invent or paraphrase.
  scripts: [
    { tab: "your partner", text: "I noticed I've been making all the [meal / school / household] decisions again. Can you take ownership of this domain for the next month?" },
    { tab: "your team", text: "This one belongs with [Name] this season. Please go to them first." },
    { tab: "a client", text: "That falls outside what I'm able to take on right now. I can recommend [alternative] or we can revisit in [month]." },
    { tab: "your family", text: "I understand why that looks easy from the outside. From the inside, it is one more decision my week cannot carry right now." },
    { tab: "yourself at 2am", text: "I am building something that will not show its shape for twenty years. That is not failure. That is the timeframe of the work." },
  ],
};
