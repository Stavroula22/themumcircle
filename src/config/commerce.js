// Every purchase button on the site reads from this file.
//
// LIVE: false  → no purchase button is shown anywhere. The book page shows the
//                book-waitlist form; the session page says "Opens alongside the book."
// LIVE: true   → purchase buttons link to the checkout URLs below.
//                The build stops with an error if LIVE is true and a URL is missing,
//                so a button can never point at "#" or an empty link.
//
// Switch LIVE to true only after the selling entity and payment account are confirmed
// (brief section 5.2).

export default {
  LIVE: false,

  checkout: {
    ebook: "",       // The Matrescence OS, €97 one-time (hosted checkout URL)
    session: "",     // Integration Session, €250
    membership: "",  // The Mum Circle, €750/month subscription (sent manually after acceptance, never shown on /circle/)
  },

  prices: {
    ebook: "€97",
    session: "€250",
    membership: "€750 per month",
  },

  // Where the checkout provider should send buyers after payment.
  thankYou: {
    ebook: "/thank-you/book/",
    session: "/thank-you/session/",
  },
};
