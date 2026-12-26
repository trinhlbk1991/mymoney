# myMoney — website

Marketing site, changelog, and legal pages for [myMoney](https://apps.apple.com/app/id6475389461).
Static site built with Jekyll 4 and deployed to Cloudflare Pages.

The site is in English and Vietnamese. The home page is a product-page layout
(hero with three phones, a scroll-driven four-step workflow, a dark
auto-capture section, a card grid for budget and goals, pricing and FAQ) at `/`
and `/vi/`. Feature pages and guides
live under `/auto-capture/`, `/privacy-by-design/`, `/pricing/`, `/guides/` and
their Vietnamese twins under `/vi/`.

Its screenshots in `assets/real/` are the light raw captures from
mymoney-mobile's `screenshots/raw/<en|vi>/iphone/light/`, resized to 660px wide
WebP (`cwebp -q 80 -resize 660 0`). `assets/guide/` holds two crops from the
app's Shortcuts setup guide.

Body text is Manrope. Headings are Chillax in English, loaded from Fontshare
because its licence forbids putting the file in a public repository, and
self-hosted Quicksand in Vietnamese, because Chillax lacks Vietnamese letters.

## Local development

```sh
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

## Editing content

Every word is rendered as static HTML at build time, so search engines and AI
crawlers (which mostly don't run JavaScript) can read it all.

| File | What it holds |
| --- | --- |
| `_data/home/en.yml`, `_data/home/vi.yml` | All home page copy, its `<title>` and description, FAQ (also emitted as FAQPage JSON-LD) and which screenshot each section shows. Same keys in both; bump `last_modified` when you change it |
| `_layouts/home.html` | The home page markup, rendered from the data above |
| `assets/js/home.js` | Behaviour only: workflow highlight, store order on Android, remembered language |
| `assets/css/home.css` | The home page styles |
| `assets/css/fonts.css` | Fonts, and the colours every page shares |
| `_pages/*.md`, `_pages/guides/`, `_pages/vi/` | Long-form pages, rendered by `_layouts/page.html` (front matter documented at the top of that file) |
| `_data/ui.yml` | Header, footer and button strings for the long-form pages, and the home page's footer links, per language |
| `_config.yml` | Domain, store links, the one-sentence positioning, structured-data facts (`feature_list`, `org_same_as`) |

Adding a page: write it in `_pages/` (or `_pages/vi/`) with `lang`, `alt` (the
other language's URL), `title`, `seo_title` (≤ 60 characters), `description`
(≤ 160), `lede` (a 2–3 sentence direct answer), `schema` and `last_modified`.
Write both languages and point their `alt`s at each other, then add the page to
`llms.txt` and the footer links in `_data/ui.yml`.

`/get/` (`_pages/get.html`) sends phones to their store; the QR code in the
closing section (`assets/qr-get.svg`) points there.

## Search and AI visibility

- `_includes/head.html` emits the title, description, canonical, hreflang pairs,
  Open Graph tags and JSON-LD: Organization, WebSite, MobileApplication and
  FAQPage on the home pages; BreadcrumbList plus Article or HowTo (and FAQPage
  when a page has `faq`) on the long-form pages.
- `sitemap.xml` lists every page with its `last_modified` date and its
  translation. `robots.txt` allows every crawler and names the AI ones.
- `llms.txt` is a plain summary of the app for AI assistants. Keep its facts in
  step with the app.
- Google Play links carry `utm_campaign=web-<lang>-<place>` (such as `web-vi-hero`
  or `web-en-blog`, cut at 30 characters) with `utm_medium=website`. App Store
  links and the Smart App Banner carry only `ct=web-<lang>`, with the
  `appstore_provider_token` from `_config.yml`, because App Store Connect hides a
  campaign until 5 people install from it. The QR code's `/get/` page keeps the
  tags when it redirects.
- `_redirects` sends the removed `/habita/` pages home.
- The plan behind all this is in `docs/seo-visibility-plan.md` (not published).

Pages use `assets/social-card.jpg` (1200×630) as their `og:image` unless they set
`image` and `image_alt`; the same script renders a blog post's own card. It is
rendered from `tool/social-card.html`; after editing that file run
`tool/render-social-card.sh` (needs Google Chrome).

The long-form pages are styled by `main.scss`, compiled by Jekyll to `/main.css`; the home page uses `assets/css/home.css`.

## Analytics

`assets/js/analytics.js`, loaded on every page from `_includes/head.html`, runs
Google Analytics 4 (property `151477014`). The measurement ID is `GA` at the top
of that file. The `#website` section of `/privacypolicy/` and
`/vi/quyen-rieng-tu/` describes it, so update both when it changes. Nothing is
sent from `localhost`.

**Consent.** Visitors in the EEA, UK and Switzerland (`ASK`, matched against
`loc` in Cloudflare's `/cdn-cgi/trace`), or whose country can't be read, see a
banner, and nothing loads from Google until they accept. Elsewhere GA loads
straight away. `localStorage` `ga` (`yes`/`no`) keeps the choice, the button on
the privacy pages changes it, and Global Privacy Control counts as a no until
there is one. Ad features are off.

**Events and parameters.** Every event carries `page_type` (`home`, `feature`,
`guide`, `blog`, `pricing`, `legal`, `get`, `other`) and `page_language` (`en`,
`vi`). Besides `page_view`, the one event is `store_click`, with
`detail` (`ios`, `android`) and `placement` (the button's campaign place, such as
`hero` or `blog`; `header` for the home page's "Get app" on phones). Tag a new
store link with `data-track`, `data-detail` and `data-placement`. A new top-level
page needs its `page_type` in `TYPES`. In GA, register `page_type`,
`page_language`, `detail` and `placement` as event-scoped custom dimensions and
mark `store_click` as a key event.

```sh
node --test tool/analytics.test.mjs
```

## Deploying to Cloudflare

The site deploys as an **assets-only Worker**: Jekyll builds `_site`, and
`wrangler.toml` points `[assets] directory` at it. There is no Worker script.

### Workers Builds (deploys on every push to `main`)

In the Cloudflare dashboard, open the Worker, then **Settings → Build**:

| Setting | Value |
| --- | --- |
| Build command | empty, or `bundle exec jekyll build` |
| Deploy command | `npx wrangler deploy` (the default) |
| Branch control | `main` |

`wrangler deploy` also runs the Jekyll build itself, then `tool/check.rb`, which
stops the deploy on a broken internal link (`[build]` in `wrangler.toml`), so the dashboard's build command is optional: with both, the
site is built twice.

Every push to `main` deploys. `.github/workflows/publish-due-posts.yml` pushes an
empty commit on the day a post is dated, so a post merged early still goes live.

Cloudflare's build image ships Ruby 3.4.4 by default, which is what this site
needs (every gem requires only >= 3.2), so no version pin is required. To force
a specific one, add a `RUBY_VERSION` environment variable in the project's
build settings or commit a `.ruby-version` file.

Then add the custom domain under the Worker's **Domains & Routes**, and set
`url:` in `_config.yml` to match.

### From your machine

```sh
npx wrangler deploy   # builds _site first
```

`_headers` sets a long cache lifetime for the fonts and basic security headers;
Workers static assets reads it from the build output.
