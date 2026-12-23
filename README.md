# BuildXSAM website
Static HTML, CSS and JavaScript. Nothing to install and no build step.

## Structure
    index.html  products.html  about.html  contact.html
    privacy.html  disclaimer.html  404.html  README.md
    assets/css/style.css
    assets/js/main.js
    assets/images/favicon.svg, README.md

## Install and test locally
1. Unzip the folder and open a terminal inside it.
2. Run `python -m http.server 8000` (or `python3`).
3. Visit http://localhost:8000

## Replace placeholders
Edit `CONFIG` at the top of `assets/js/main.js`: `dashboard`, `github`, `alertBot`, `morningBrief`, `email`.

**Contact form:** create a form at a service such as Formspree, paste its URL into `formEndpoint`, send a test message, then update `privacy.html` to name the service and remove "its contact form is not connected".

## GitHub
Create an empty repository named `buildxsam-website` on GitHub, then:

    git init
    git add .
    git commit -m "Initial website"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/buildxsam-website.git
    git push -u origin main

Never commit API keys or bot tokens.

## Cloudflare Pages
1. In the Cloudflare dashboard, open Workers & Pages, create an application, choose Pages and import your Git repository. Menu names can change.
2. Framework preset: None. Build command: empty. Output directory: `/`.
3. Deploy. `404.html` is used automatically for missing pages.
4. Add your own domain under the project's custom domains. A domain itself usually costs money.

After you have a domain, consider adding canonical tags, `og:url`, a sitemap and `robots.txt`.

## Testing checklist
- [ ] Every header and footer link works
- [ ] Mobile menu opens, closes and works with the keyboard
- [ ] No sideways scrolling at 360px, 768px and 1440px
- [ ] Product, GitHub and email links go to the right places
- [ ] Contact form delivers a test message (or stays disabled)
- [ ] A made-up address shows the 404 page on the live site
- [ ] No errors in the browser console
- [ ] Chrome, Firefox, Safari and Edge checked
- [ ] Privacy policy and disclaimer reviewed (they are templates, not legal advice)
