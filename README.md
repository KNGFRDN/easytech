# EasyTech Digital Solutions — Multi-page Static Website

A no-build static conversion of the supplied EasyTech project. The site uses HTML5, CSS3 and vanilla JavaScript only. It does not require React, TypeScript, Vite, Node.js, npm, a database or a build step on the hosting server.

## Pages

- `index.html` — Home
- `services.html` — Services and problem explorer
- `work.html` — Portfolio and before/after comparison
- `pricing.html` — Packages, comparison, estimate builder and FAQs
- `about.html` — Process and Kenya-focused proof/testimonials
- `contact.html` — Contact details and enquiry form
- `404.html` — Not-found page

The navigation uses ordinary HTML links. Extensionless paths (`/services`, `/work`, etc.) are also supported by the included `.htaccess` (Apache/cPanel) and `_redirects` (Netlify/Cloudflare Pages).

## cPanel / shared hosting

1. Upload this ZIP to `public_html` in cPanel File Manager.
2. Extract it directly into `public_html` so `index.html`, `.htaccess`, `css/`, `js/` and `assets/` are at the web root.
3. Visit the domain and test each page and the interactive controls.

For Netlify or Cloudflare Pages, deploy the extracted folder as-is; no build command is needed.

## Configure business details

Edit `js/config.js` in one place:

- `phoneDisplay` / `phoneTel`: replace the sample business phone number.
- `whatsapp`: replace with the real WhatsApp number in international digits-only format (for example `2547XXXXXXXX`).
- `email`: confirm the monitored inbox.
- `address`: confirm the published office address.
- `socials`: add verified profile URLs.
- `website`: set the production canonical domain.
- `formEndpoint`: add a Formspree-compatible JSON endpoint or another endpoint accepting the documented JSON POST.

The contact form deliberately does not show a success state while `formEndpoint` is empty. It reports that it is not connected and offers WhatsApp/email instead. After configuring the endpoint, test a real submission from the deployed domain.

## Content and launch checks

- Confirm the configured phone and WhatsApp numbers before publication.
- The testimonial conversations are sample placeholders; replace them with real, permissioned client quotes before launch.
- Confirm portfolio names, case-study results, prices, location and opening hours before publication.
- The source archives did not include a library of image/font files. The portfolio artwork and before/after example are code-drawn; Google Fonts load remotely with system fallbacks.
- The contact form requires a real endpoint before it can deliver enquiries.

## Features retained

- Six separate static pages with shared navigation and footer.
- Dark/light theme with `localStorage` persistence and OS-preference fallback.
- Problem explorer, portfolio filters, pricing comparison and estimate builder.
- Before/after range slider and FAQ disclosures.
- Responsive mobile navigation, floating WhatsApp CTA and contact details.
- Scroll reveal effects, reduced-motion CSS support and keyboard-operable controls.

## SEO and hosting

Update canonical and Open Graph URLs in each HTML page if the domain changes. Update `sitemap.xml` and `robots.txt` accordingly. Apache uses `.htaccess`; Netlify/Cloudflare Pages use `_redirects`.

## QA notes

JavaScript syntax, local asset references, route files and page-specific section visibility are checked in this package build. The form cannot be end-to-end tested until a real endpoint is configured. A live browser/device test and confirmation of business placeholders are still required before production launch.
