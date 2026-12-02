# BonTech content

Written content for the new BonTech Security website, and the source text it was built from. The website itself is in [`../website`](../website).

| Path | What it is | Used by the build? |
|---|---|---|
| [service-pages/](service-pages/README.md) | Rewritten copy for the 5 service pages, with SEO titles and meta descriptions | No: reference copy. The live text is in `website/tools/services.js` |
| [about-us-page.md](about-us-page.md) | Rewritten About Us page | No: reference copy. The live text is in `website/tools/build.js` |
| `pages/terms.md`, `pages/privacy-policy.md`, `pages/data-policy.md` | Legal texts taken from the current bontech.fr | **Yes**: the Terms, Privacy Policy and Data Policy pages are generated from these files |
| [BONTECH_SITE_SUMMARY.md](BONTECH_SITE_SUMMARY.md) | Review of the current bontech.fr: pages, contact details, packages, and the template text that needed replacing | No |

## Editing the legal pages

Edit the Markdown file in `pages/`, then rebuild the site with `node website/tools/build.js` from the repository root. Any "[Company Name]" placeholder is replaced with "BonTech Security" during the build.

Have the legal texts checked by BonTech before going live. They are the texts currently published on bontech.fr, not newly written ones.
