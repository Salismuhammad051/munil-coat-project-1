# MUNIL COAT Website – Corporate Edition (Option C)

Official website for **Multi-Users Nigeria Limited (MUNIL COAT)**. Pure HTML, CSS and vanilla JavaScript – no build step.

## Pages and sections
- `index.html` – Home · About · Leadership · Paint Products · Colours · **Our Gallery** (101 photos + lightbox) · Services · Architecture & Construction · Painting & Decoration (with quantity calculator) · Locations · Distributor application · Request a Quote · Contact · FAQ · Privacy
- `shop.html` – product shop: size / quality / colour selection, live prices, comparison table, cart, WhatsApp order enquiry
- `404.html` – branded error page

## Where to edit things (all in `data.js`)
| What | Where |
|---|---|
| Prices, sizes, quality tiers | `MUNIL.products[].prices` |
| Colour suggestions | `MUNIL.colourFamilies` |
| Branch addresses | `MUNIL.branches` |
| Phones / emails / WhatsApp number / RC number | `MUNIL.company` |
| Leadership, services, FAQ | `MUNIL.leadership`, `.services`, `.faqs` |
Gallery photos are listed in `gallery-data.js`; image files are in `images/gallery/` (`t-` prefix = thumbnail).
The confirmed RC number is `1390196` in the central company data and visible website copy.

## Confirmed price list (Naira)
Matt 4 L 15,000 / 19,000 · 20 L 60,000 / 80,000 (Standard / Premium) · Satin 4 L 15,000 / 19,000 · 20 L 70,000 / 80,000 · Emulsion 4 L 3,500 · 20 L 12,000 · Brilliant White 4 L 10,000 · 20 L 30,000 · Gravitex 20 L 50,000 (20 L only).

## Ordering model
Enquiry-only: the cart builds a WhatsApp message (product, size, quality, colour, quantity, unit price, subtotal, total) addressed to **+234 907 728 5510**. No online payment. Colours are *suggestions subject to availability*.

## Deploy
1. Upload the contents of this folder to your host (GitHub Pages: push to the repository).
2. The current `robots.txt`, sitemap and canonical URLs point to the existing GitHub Pages address. Update all three if the company moves to a new domain.
3. Google Analytics is intentionally disabled until the company provides a real GA4 Measurement ID. Add the official ID before enabling analytics and updating the privacy notice.
4. Test the WhatsApp order flow on a real phone.

## Not yet included / future
- Product photos are included for MUNIL Emulsion, MUNIL Gravitex and MUNIL Screeding Paint.
- Leadership photographs (initial avatars are shown).
- Genuine customer testimonials (none supplied – section intentionally omitted).
- AI customer-service chatbot – **future feature, not operational**.
- Downloadable company profile – the full PDF contains director addresses, signatures and tax identifiers, so it is not published; share it on request instead.


## Corporate Edition 2.0 implementation notes
- Company registration number is set to RC 1390196 throughout the website, as confirmed for this revision.
- Google Analytics has been removed from page loading until the company supplies its real GA4 Measurement ID.
- Added skip-to-content accessibility links, persistent WhatsApp contact shortcuts, Organization structured data, canonical URLs, and a production sitemap/robots.txt for the existing GitHub Pages address.
- Updated About, leadership, services, gallery and architecture copy to be more customer-facing while avoiding unsupported claims.
- Enquiry forms still prepare messages for WhatsApp or the visitor’s email app; they do not store submissions on a server.
- The website remains enquiry-only; no online payment gateway or order-management backend is included.
