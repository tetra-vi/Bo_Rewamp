# Putting the new BonTech website live (Hostinger)

The upload package is **`bontech-website-upload.zip`** (6.5 MB). It is the contents of the `dist/` folder: 16 pages, images, `.htaccess`, `send.php`, `sitemap.xml` and `robots.txt`.

It replaces the current WordPress site at bontech.fr. Do the steps in order and **don't skip step 1**.

---

## Step 1: Back up the current WordPress site

In Hostinger hPanel, open **Websites → bontech.fr → Manage → Files → Backups** and download a backup of **both the files and the database**. Keep it somewhere safe. This is your way back if anything goes wrong.

## Step 2: Client area and shop: retired (decided)

The WordPress customer accounts, WooCommerce shop and customer service plugin are **not in use** and are retired with the move. Nothing to do: old login and account links redirect to the home page, and shop and product links redirect to Pricing.

If a client area is ever needed again, run it on a subdomain (e.g. `portal.bontech.fr`), set `login` in `tools/lib.js` and rebuild. A "Client Login" button then appears in the header.

## Step 3: Create the sending mailbox for the forms

The quote, demo and contact forms are sent by `send.php` **from `no-reply@bontech.fr` to `info@bontech.fr`**.

- In hPanel open **Emails** and create the mailbox `no-reply@bontech.fr`. It only needs to exist, so mail from it is trusted.
- Or, to use an existing address instead, open `send.php` and change the `FROM` line.

## Step 4: Upload the new site

1. In hPanel open **Files → File Manager** and go into `public_html`.
2. Create a folder named `_old-wordpress` and **move every existing file and folder** of `public_html` into it, including the WordPress `.htaccess`. Your backup from step 1 stays the real safety net; this folder just keeps the old files nearby.
3. Upload `bontech-website-upload.zip` into `public_html` and **Extract** it there.
4. Check that `index.html`, `.htaccess` and the `assets` folder are **directly inside `public_html`**, not in a sub-folder. Turn on "show hidden files" to see `.htaccess`. Then delete the zip.

## Step 5: Test

- [ ] https://bontech.fr opens the new home page, and `http://` and `www.` versions redirect to it.
- [ ] Old links redirect, e.g. `bontech.fr/about-us/` → About, `bontech.fr/pricing-plan/` → Pricing, `bontech.fr/services/24-7-cctv-monitoring/` → the 24/7 page.
- [ ] A made-up address such as `bontech.fr/xyz` shows the "no signal" 404 page.
- [ ] Send a test through **Request a Quote**, **Request a Demo** and **Contact**. Each should say "Thank you! Your request has been sent", and an email should reach info@bontech.fr. Check the spam folder the first time.
- [ ] Check the site on a phone, including the menu.

If a form shows an error, check step 3 first. If mail still doesn't arrive, Hostinger support can confirm that PHP `mail()` is enabled for the plan.

## Step 6: Tell Google

In **Google Search Console** (add bontech.fr if it isn't there yet), submit `https://bontech.fr/sitemap.xml`. The redirects in `.htaccess` pass the old pages' rankings to the new ones.

When everything works for a week or two, you can delete `_old-wordpress` and its database.

## Going back

Delete the new files from `public_html`, move the contents of `_old-wordpress` back, or restore the step 1 backup in hPanel.

---

## Making changes later

1. Edit the content in `tools/` (see `README.md`).
2. Run `node tools/build.js`. This regenerates `dist/`.
3. Preview with `node tools/serve.js` and open http://localhost:4173.
4. Re-zip in PowerShell:
   `tar.exe -a -cf bontech-website-upload.zip -C dist .`
5. Upload and extract over the files in `public_html`.

## Using a different host

The site works on any static host (Netlify, Cloudflare Pages, GitHub Pages…), with two differences:

- `send.php` needs PHP. Without it, the forms fall back to opening the visitor's email app addressed to info@bontech.fr. Use a form service (e.g. Formspree) instead.
- `.htaccess` is Apache/LiteSpeed only. The old-URL redirects must be re-created in that host's redirect settings.
