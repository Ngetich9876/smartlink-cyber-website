# Smartlink Cyber & Photostudio Njipiship: website

Static website hosted on GitHub Pages: https://ngetich9876.github.io/smartlink-cyber-website/

Plain HTML, CSS and JavaScript. There are no frameworks, no build step and nothing to install.

```
index.html              Home page (all sections)
404.html                "Page not found" page
assets/css/styles.css   All styles (colours are defined at the top under :root)
assets/js/main.js       Mobile menu, animations, service request form
assets/img/             Photos, share image, icons
assets/fonts/           DM Sans font (SIL Open Font License)
robots.txt, sitemap.xml, site.webmanifest
SECURITY.md             Security notes and rules for editing
AUDIT-REPORT.md         Full audit, changes and test results
```

## Deploying (upload through the GitHub website)

1. Open https://github.com/ngetich9876/smartlink-cyber-website.
2. **Delete the old folders.** Open `smartlink_ceo_update`, click each file → "…" → **Delete file** → commit. Repeat for `smartlink_ceo_website_update_with_scanning` and for `README.txt`.
3. **Upload the new files.** Click **Add file → Upload files**. Drag in **everything inside** the unzipped `smartlink-cyber-website` folder, including the `assets` folder. Do not drag the outer folder itself. Accept when GitHub asks to replace `index.html` and the two portfolio files.
4. Write a commit message such as "Secure redesign and SEO upgrade", choose **Commit directly to the main branch**, and click **Commit changes**.
5. Check **Settings → Pages**. The source should be "Deploy from a branch", `main`, `/ (root)`, and **Enforce HTTPS** should be ticked.
6. Wait 1–3 minutes, then open the site and press **Ctrl+F5** (or pull to refresh on a phone).

If you use Git on a computer, the package also includes `smartlink-upgrade.bundle`. To use it:

```
git fetch smartlink-upgrade.bundle upgrade/secure-redesign-2026:upgrade/secure-redesign-2026
git checkout main && git merge upgrade/secure-redesign-2026 && git push
```

## After deploying

- On your phone, test the WhatsApp, Call and Email buttons and the service request form.
- Run Lighthouse: open the site in Chrome → right-click → **Inspect** → **Lighthouse** → Analyze.
- Submit the sitemap in **Google Search Console** (https://search.google.com/search-console): add the property for the site URL, then go to Sitemaps and enter `sitemap.xml`.
- Check the share preview with https://www.opengraph.xyz/.

## Common edits

- **Phone or email:** search `index.html` for `254721930536` and `ngejosphat@gmail.com`. Also update `BUSINESS_WHATSAPP` and `BUSINESS_EMAIL` at the top of `assets/js/main.js`, and the JSON-LD block in the `<head>`.
- **Opening hours** (once confirmed): edit the "Opening hours" item in the Contact section and the FAQ answer. Also add `"openingHours": "Mo-Sa 08:00-18:00"` (your real hours) to the JSON-LD.
- **Gallery photos:** follow the HTML comment above the "What we can create" section.
- **Testimonials:** add only genuine reviews, with the customer's permission.
