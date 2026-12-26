# Luxea — Digital Wedding Invitations

A luxury, responsive, zero-dependency digital wedding invitation website built with clean HTML5, CSS3, SVG artwork, and modular JavaScript. Ready to preview immediately and deploy to Netlify, Vercel, or Cloudflare Pages with a custom domain later.

## Quick Local Preview (No Domain Required)

- **Fastest option:** Double-click `index.html` to open directly in your browser. All 30 templates, interactive opening animations, WhatsApp links, live countdowns, music player, and QR codes work without any server or build step.
- **Local server option (with Python):**
  ```powershell
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

## One-File Business Configuration

Open [`js/config.js`](js/config.js) to update:
- **WhatsApp Number** (`whatsapp.number` and `whatsapp.countryCode` — currently set to `+91 9539266516`)
- **Instagram Handle** (`instagram.handle` — currently `[INSTAGRAM_HANDLE]`)
- **Website Domain** (`domain.url` — currently `[WEBSITE_DOMAIN]`)
- **Packages & Pricing** (`packages` — currently `"Contact us for pricing"`)
- **Default Audio / Music Settings** (`audio`)

Updating `js/config.js` automatically updates every WhatsApp button, enquiry CTA, RSVP link, footer link, and QR share URL across the site.

## Adding Individual Customer Wedding Links

Open [`js/couples.js`](js/couples.js) and add a new entry referencing any of the 30 master template IDs:

```js
'your-couple-slug': {
  templateId: '13-noor-e-nikah',
  couple: { first: 'Name 1', second: 'Name 2', short: 'N & N' },
  dateISO: '2027-02-14T18:00:00+05:30',
  dateDisplay: 'Sunday, 14 February 2027',
  timeDisplay: 'Nikah 6:00 PM · Dinner 7:30 PM',
  family: 'Family invitation line',
  message: 'Personalised invitation message',
  rsvpMessage: 'Custom WhatsApp RSVP text'
}
```

When deployed with the included `_redirects` / `netlify.toml` / `vercel.json` files, clean URLs like `luxeainvite.com/ashi-and-atif` automatically work without rebuilding.

## Deploying Later (When Ready for a Domain)

1. Drag and drop this entire folder into **Netlify Drop** (or connect via GitHub to Netlify / Vercel / Cloudflare Pages).
2. No build command is needed — publish directory is `.` (root).
3. Test your free temporary preview URL (`https://your-site.netlify.app`).
4. Once satisfied, buy your domain (e.g. `luxeainvite.com`), attach it in Netlify Domain Settings, and update `domain.url` in `js/config.js`.

## Project Structure

- `index.html` — Main storefront page and SPA host
- `css/main.css` — Luxea brand design system & homepage styles
- `css/openings.css` — Interactive opening animation styles
- `css/invitation.css` — Full invitation layout & multilingual font helpers
- `js/config.js` — Central business settings
- `js/templates.js` — All 30 original wedding invitation templates & filters
- `js/couples.js` — Sample personalised couple links
- `js/artworks.js` — Bespoke inline SVG thumbnails, ornaments & art plates
- `js/audio.js` — User-controlled Web Audio instrumental music engine
- `js/qr.js` — Zero-dependency scannable QR code generator
- `js/openings.js` — Interactive opening ceremony controller
- `js/invitation.js` — Reusable 11-section wedding invitation renderer
- `js/app.js` — Filtering, search, FAQ, WhatsApp enquiry builder & routing
- `netlify.toml`, `_redirects`, `vercel.json` — Clean URL routing for deployment
