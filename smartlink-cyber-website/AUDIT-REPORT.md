# Smartlink Cyber & Photostudio Njipiship: audit and upgrade report

Branch: `upgrade/secure-redesign-2026` · Date: 5 December 2026
Live site audited: https://ngetich9876.github.io/smartlink-cyber-website/

## 1. What the repository contained

| Item | Finding |
|---|---|
| Architecture | One static HTML page with inline CSS and a one-line inline script. No framework, no build step, no backend, no database, no third-party JavaScript. Hosted on GitHub Pages. |
| `index.html` | The live page: 8 service cards, CEO section, contact details, WhatsApp and call buttons. |
| `smartlink-portfolio(2).html`, `smartlink-portfolio(4).html` | Two identical, unlinked draft pages. They were published at public URLs, used a different colour scheme and hot-linked the CEO photo by absolute URL. |
| `smartlink_ceo_update/`, `smartlink_ceo_website_update_with_scanning/` | Backup copies of older versions of `index.html`, each with another copy of the 2.1 MB photo. Both were publicly served. |
| `ceo-ngetich-nyaberi-josephat.png` | 1241×1268 PNG, **2.1 MB**, displayed at about 300 px wide. Stored 3 times (6.4 MB). |

## 2. Security weaknesses found

The attack surface was small: no forms, no user input, no database, no secrets and no external scripts. These are the real findings, in order of importance:

| # | Weakness | Severity |
|---|---|---|
| S1 | No Content Security Policy. If any script were ever injected (for example through a compromised edit), nothing would restrict it. | Medium |
| S2 | Stale backup folders and draft pages were publicly served from the repository, so old content was published that nobody maintained. | Low–Medium |
| S3 | Inline `onclick` handler and inline `<script>`/`style=""` attributes made a strict CSP impossible. | Low |
| S4 | No referrer policy, so full page URLs were sent to wa.me and other external sites. | Low |
| S5 | Nothing warned customers not to send KRA, eCitizen, HELB or banking passwords, even though the site advertises help with those accounts. Customers often send credentials over WhatsApp. | Medium (customer risk) |
| S6 | No custom 404 page, so mistyped URLs showed GitHub's default page. | Informational |
| S7 | The email address is published in plain text and can be harvested for spam. This is a deliberate trade-off for a business contact; see "Remaining risks". | Informational |
| — | SQL injection: **not applicable**. There is no database or server code. | — |
| — | Exposed secrets or API keys: **none found** in any file or the commit history (single commit). | — |
| — | Vulnerable JavaScript libraries: **none**. The site uses no libraries. | — |
| — | Mixed content: **none**. All external links were already HTTPS. | — |

## 3. Security fixes implemented and verified

| Fix | How it was verified |
|---|---|
| **S1** Strict CSP via `<meta http-equiv>`: `default-src 'self'`; scripts only from this site plus one hash-pinned inline line; no `eval`, no plugins (`object-src 'none'`), `base-uri 'self'`, `form-action 'none'`, `connect-src 'none'`, `frame-src 'none'`, `upgrade-insecure-requests`. Redirect stubs and the 404 page have their own stricter CSPs. | Playwright run on 3 device sizes with console capture: **0 CSP violations, 0 console errors**. |
| **S2** Removed both backup folders and the old `README.txt`. Replaced the two portfolio drafts with `noindex` redirect stubs, so old shared links still work and nothing stale is published. Their useful content (the "what we can create" section) was merged into the homepage. | Test: old portfolio URL redirects to the homepage. |
| **S3** All CSS and JS moved to external files. No inline handlers or style attributes remain. | CSP test above, which would fail if any remained. |
| **S4** `referrer` policy set to `strict-origin-when-cross-origin`. | Present in the page source. |
| **S5** Prominent "Keep your passwords private" notice. The enquiry form **refuses to send any message that appears to contain a password, PIN, OTP or CVV**. | Test: a message containing "password: Secret123" is blocked. |
| **S6** Branded `404.html` with a CSP that allows no scripts. | Test: 404 page loads styled. |
| Input validation and sanitisation on the new form: length limits, a name pattern, Kenyan phone pattern, control and bidi-override characters stripped, and output only ever URL-encoded and never written into the page as HTML. | Tests: `<script>` in the name is rejected. An `<img onerror>` payload in the message is carried as inert, URL-encoded text and **never appears in the page DOM**. |
| Spam protection: a hidden honeypot field, a minimum fill-in time, and a design where the form **cannot send anything by itself**. It only opens the visitor's own WhatsApp or email app with a pre-written message, so bots cannot flood the business through it. | Test: a submission with the honeypot filled is silently dropped. |
| No browser storage: no cookies, `localStorage` or `sessionStorage`. No analytics or trackers. | Test: storage and cookie count is 0 after use. |
| External links use `rel="noopener"`. No link uses `target="_blank"`, so reverse-tabnabbing is not possible. | Link audit test. |

### GitHub Pages limitations (not faked)

GitHub Pages **does not let you set custom HTTP response headers**. So:

- **Not implemented, because they need a host or CDN that can set headers:** `Strict-Transport-Security` (HSTS) as your own header, `X-Frame-Options` / CSP `frame-ancestors` (clickjacking protection, which browsers ignore in a meta CSP), `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and CSP violation reporting (`report-uri`/`report-to`).
- **What still protects you:** GitHub Pages serves `github.io` over HTTPS, and `github.io` is on the browsers' HSTS preload list. Keep "Enforce HTTPS" ticked in *Settings → Pages*.
- **To get the missing headers:** put the site behind **Cloudflare** (free plan, with a Transform Rule for response headers), or move it to **Netlify** or **Cloudflare Pages**. Both are free for a site this size and read a `_headers` file. A ready-to-use `_headers` file is in `SECURITY.md`.

## 4. Website improvements

**Design.** Full redesign that keeps the Smartlink navy and gold identity and the "S" logo. Changes:
- Self-hosted DM Sans typeface
- Hero with a subtle print-registration grid and crop-mark details
- Consistent line icons in place of emoji (emoji render differently on each phone)
- Elevated service cards, a CEO portrait card, a dark "what we create" section, and a redesigned contact panel and three-column footer
- Subtle scroll-in animations, switched off for users who prefer reduced motion

**Services.** All **12** services are now listed separately, each with a category label and its own pre-filled WhatsApp enquiry link: printing and photocopying, scanning, typing, graphic design, KRA, HELB, eCitizen, online applications, passport photos, professional photography, computer repair, lamination.

**Functionality.**
- WhatsApp, click-to-call and email links throughout
- A service request form that writes a WhatsApp or email message for the visitor to send
- A 6-question FAQ that works without JavaScript
- A Google Maps directions link
- Floating WhatsApp and Call buttons that hide while the hero's own buttons are on screen
- An accessible mobile menu
- A print stylesheet

**SEO.**
- Keyword-focused `<title>` and meta description ("cyber services in Njipiship", printing, KRA, eCitizen, passport photos and so on)
- Canonical URL
- Open Graph and Twitter cards with a custom 1200×630 share image
- `LocalBusiness` JSON-LD containing only verified facts, plus the service catalogue
- `robots.txt` and `sitemap.xml`
- One `h1` with a correct heading order
- Favicons and a web manifest

**Performance.**
- The CEO photo is served as responsive WebP or JPEG at 20–69 KB instead of 2.1 MB. It is lazy-loaded with fixed dimensions, so the layout does not shift.
- No external requests at all
- One 50 KB font file
- About 9 KB of JS

**Accessibility (WCAG 2.2 AA).**
- Skip link and visible focus rings
- Labelled landmarks and an `aria-expanded` menu that closes with Esc
- Labelled form fields with inline, announced error messages, and focus moved to the first error
- Touch targets of at least 44 px
- Colour contrast checked automatically
- Decorative icons hidden from screen readers

**Code quality.**
- Duplicate files removed
- Separate HTML, CSS and JS files with no frameworks
- The page works without JavaScript: the menu becomes a plain link list and all content stays visible

## 5. Files

| Status | File |
|---|---|
| Modified | `index.html` (rewritten) |
| Modified | `smartlink-portfolio(2).html`, `smartlink-portfolio(4).html` (now redirect stubs) |
| Created | `assets/css/styles.css`, `assets/js/main.js` |
| Created | `assets/fonts/dmsans-latin-var.woff` (DM Sans, SIL Open Font License) |
| Created | `assets/img/ceo-ngetich-nyaberi-josephat-480/800.webp/.jpg`, `og-image.jpg`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` |
| Created | `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest` |
| Created | `README.md`, `SECURITY.md`, `AUDIT-REPORT.md`, `_config.yml` (keeps these docs off the public site) |
| Removed | `smartlink_ceo_update/` (3 files), `smartlink_ceo_website_update_with_scanning/` (2 files), `README.txt` |
| Kept unchanged | `ceo-ngetich-nyaberi-josephat.png` (the original master photo; no longer loaded by the page) |

## 6. Test results

Automated tests ran in headless Chromium (Playwright) against a local server that mirrors the GitHub Pages path.

| Test | Result |
|---|---|
| Console errors and failed requests (desktop 1366 px, tablet 820 px, iPhone 13) | PASS: none |
| CSP violations | PASS: none |
| Horizontal overflow on all three sizes | PASS: none |
| All 43 links (anchors, wa.me format and number, tel, mailto, HTTPS-only, local files) | PASS |
| All new assets, robots, sitemap, manifest and 404 return HTTP 200 | PASS |
| Heading hierarchy, image alt text, form labels | PASS |
| Keyboard: first Tab shows "Skip to main content" with a focus ring | PASS |
| Text colour contrast, WCAG AA (automated, solid backgrounds) | PASS, after fixing 3 issues the test found (see below) |
| Mobile menu opens with `aria-expanded=true` and closes on Esc | PASS |
| Form: empty fields, bad name, bad phone, password detection, XSS payload, WhatsApp output, email output, honeypot | PASS (10 checks) |
| No cookies or storage | PASS |
| JavaScript disabled: navigation visible, all 12 services visible | PASS |
| Performance on simulated slow 4G with a 4× slower CPU | **Old:** 2,112 KB, page load 10.6 s. **New:** 119 KB, page load 0.9 s, LCP 1.0 s, CLS 0.000 |

**Bugs that testing caught and that are now fixed:**
1. The gold "WhatsApp us" button in the Contact section had white text on gold, at a contrast ratio of 1.9:1.
2. The floating WhatsApp button was green at 4.3:1 contrast; it is now 5.5:1.
3. Submit button missed clicks: on the form, clearing an error message when the user left a field moved the submit button in the middle of a click, so the click missed. Errors now re-check while the user types instead.

**Not run:**
- Google Lighthouse: this environment has no internet access to install it. Run it yourself after deploying (see README). The metrics above measure the same things.
- Real-device tests on actual phones and of the WhatsApp app hand-off: please test on your own phone after deploying.

## 7. Remaining risks and limitations

- **HTTP security headers** cannot be set on GitHub Pages (see section 3). Clickjacking protection in particular needs Cloudflare, Netlify or Cloudflare Pages.
- **Unverified business details were left out on purpose:**
  - Opening hours: the site says "call to confirm"
  - Exact map pin: the site uses a Google Maps *search* link, because the location could not be verified online
  - Testimonials: none were supplied, so none were written
  - Gallery photos: the tiles are clearly labelled service examples
  - Prices: none listed
- **Service descriptions to check.** The wording for KRA, HELB, eCitizen and the other services was written for this upgrade. Please check that each one accurately describes what you offer.
- **Public email address.** The plain-text email can attract spam. Gmail's filtering is usually enough.
- **Form hand-off.** The form relies on the visitor having WhatsApp or an email app. Phone, WhatsApp and email links are always shown as alternatives.
- **Repository size.** The original 2.1 MB master photo is still in the repository root. Delete it later if you have a copy elsewhere.

## 8. Recommendations for future upgrades

1. Create a **Google Business Profile** for "Smartlink Cyber & Photostudio Njipiship". It is the biggest win for local search. Then add your verified opening hours and exact map pin to the site and to the JSON-LD.
2. Add **real photos** of the shop, printed work and studio. Replace the gallery tiles as shown in the HTML comment in `index.html`.
3. Collect **genuine customer reviews**, ideally on Google, and display them with each customer's permission.
4. Move to **Cloudflare Pages or Netlify** for HTTP security headers, or add Cloudflare in front of a custom domain.
5. Buy a **custom domain** (for example a `.co.ke`) for trust and SEO.
6. If you later need a form that sends without WhatsApp or email, use a service such as **Formspree** with its spam filtering and add its domain to the CSP `form-action`. Never put API keys in the page.
