
## Private gift pages

`/sandra/`, `/nineveh/`, `/olivia/` and `/codie/` are private gift pages: noindex, not in the sitemap,
linked from nowhere. Each PDF sits in an unguessable folder next to its page.
New gift pages start from `templates/private-gift-page.html` (instructions inside the file).
Opens and download clicks appear in Netlify under Forms → gift-opened.

## How changes go live

The repository is linked to the Netlify project `themumcircle`.

- `main` is production: every merge into `main` publishes themumcircle.com.
- Every pull request gets a Netlify deploy preview with its own link.
- Nothing is merged into `main` without Stavroula's approval.
- Do not upload folders with Netlify Drop any more: an upload replaces every file and
  would remove anything not in it (this is how the gift pages were lost on 9 December).
