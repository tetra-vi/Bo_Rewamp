# BonTech Security website (redesign)

A static, dark-theme rebuild of bontech.fr in the BonTech logo colours: sky blue `#38AEE8` and warm grey `#767071` on deep navy. The layout takes inspiration from the "Daily-Ads" reference (glass cards, pill badges, two-tone headlines, stats row, outlined icon circles). All content is BonTech's own: real packages, prices, services, contact details and legal text.

## Pages (16)

| Page | File |
|---|---|
| Home | `index.html` |
| About Us | `about.html` |
| Services overview | `services.html` |
| 24/7 CCTV Monitoring | `service-24-7-cctv-monitoring.html` |
| Immediate Incident Detection & Alerts | `service-incident-detection-alerts.html` |
| System Health Monitoring | `service-system-health-monitoring.html` |
| Event-Based Monitoring | `service-event-based-monitoring.html` |
| AI-Based Video Analytics | `service-ai-video-analytics.html` |
| Packages & Pricing (full comparison table) | `pricing.html` |
| Request a Quote | `request-quote.html` (accepts `?package=Standard` etc.) |
| Request a Demo | `request-demo.html` |
| Contact (with map) | `contact.html` |
| Terms / Privacy / Data Policy | `terms.html`, `privacy-policy.html`, `data-policy.html` |
| 404 | `404.html` |

## Editing

Pages are generated into `dist/` (the folder you upload). Edit the sources, then rebuild:

```
node tools/build.js
```

- `tools/lib.js`: header, footer, contact details (`SITE`), packages and prices (`PACKAGES`), comparison table (`COMPARE`), icons
- `tools/services.js`: content of the 5 service pages
- `tools/build.js`: home, about, services, pricing, forms, contact, legal pages
- `assets/css/style.css`: layout and styling, colour variables at the top, phone rules at the bottom
- `assets/css/motion.css`: comparison tables, package cards, hover effects and animations
- `assets/css/light.css`: the off-white bands. Any section with the class `section-alt` turns light; remove the class to make a section navy again.
- `assets/js/main.js`: menu, scroll animations, count-ups, card tilt and spotlight, dashboard clock, form handling
- `tools/static/`: files copied as-is into `dist/` (`send.php`, `.htaccess`, `robots.txt`). `sitemap.xml` is generated.
- The legal pages are generated from the text extracted from the live site in `../bontech-site/pages/`. "[Company Name]" is replaced with "BonTech Security".

Only images that a page uses are copied into `dist/`.

Preview locally: `node tools/serve.js`, then open http://localhost:4173 (it also fakes `send.php` so forms can be tested).

### Image helpers

Both are one-off scripts with no dependencies. Their output is already in `assets/img/`.

- `node tools/make-light-logo.js assets/img/logo.png assets/img/logo-light.png` turns the grey logo light for dark backgrounds.
- `node tools/make-thumbs.js 240 assets/img/pkg-entry.png assets/img/pkg-entry-sm.png` makes the package badge thumbnails. The full-size badges are not in the repository.

**Deploying:** see [DEPLOY.md](DEPLOY.md). The upload package `bontech-website-upload.zip` is not in the repository; build it with `tar.exe -a -cf bontech-website-upload.zip -C dist .` after running the build.

## Notes

1. Forms post to `send.php` (PHP mail to info@bontech.fr). Without PHP they fall back to opening the visitor's email app.
2. The WordPress shop, checkout and client accounts are not part of this site. See DEPLOY.md step 2. The "Client Login" button appears only when `SITE.login` is set in `tools/lib.js`.
3. Fonts and map load from Google (Plus Jakarta Sans, Google Maps embed). Under GDPR you may need a cookie banner, or self-host the font.
4. Claims to confirm (also in `../bontech-site/service-pages/README.md`): operator verification of every alert, alarm/POS integrations, on-site repairs, no facial recognition.
5. The dashboard and phone screens are illustrations built in HTML/CSS, not live data.
6. Banner images are about 1 MB each (lossless WebP). Re-exporting them as lossy WebP (~150 KB) would make pages load faster.
