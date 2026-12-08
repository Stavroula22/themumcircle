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
    stabiliser: false,     // step 4
    circle: false,         // step 3
    session: false,        // step 3
    organisations: false,  // step 2
    gift: false,           // step 2
    systemMap: false,      // step 4
  },

  // Book page slots that stay hidden until Stavroula supplies the text (verbatim).
  bookExcerpt: null,       // opening passage for "From the opening pages:"
  bookScript: null,        // one sentence from the Scripts Library
};
