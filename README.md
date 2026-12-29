# SRR (Sun Reach Resources) — Society Site Management Website

A simple, mobile-first website built for **SRR (Sun Reach Resources)** to replace plain-text WhatsApp Status messages for urgent worker requirements with one clean, shareable link.

**Live Website:** `https://YOUR-NETLIFY-LINK.netlify.app` *(replace with your live Netlify URL)*

---

## Problem & Solution

Previously, urgent requirements for male and female society site workers were posted as plain text in WhatsApp Status — making details easy to miss and hard to act on.

With this website, the site manager shares **one permanent link** in Status. Anyone who taps it immediately sees:
- The highlighted **SRR (Sun Reach Resources)** logo and company details
- The current **urgent worker requirement** notice
- A **one-tap Call button** (`tel:`) that opens the phone dialer directly
- A **WhatsApp message button** with a pre-filled inquiry
- **Working hours**, **address**, and a clickable **Google Maps** location link
- Supported work roles (*Housekeeping, Security, Gardening, Electrician, Plumber, Supervisor*)

---

## Key Features

- **Mobile-first design** optimized for viewers opening links from WhatsApp Status
- **Highlighted company branding** with colors matched to the SRR logo
- **One-tap contact** — direct phone dialer and pre-filled WhatsApp message
- **Single-file configuration** — update the notice, phone number, hours, or address by editing `config.js`
- **Easy urgent notice toggle** — turn the notice banner on/off with `showNotice: true / false`
- **Link preview ready** — includes Open Graph tags for clean WhatsApp link previews
- **Zero dependencies** — fast loading with plain HTML, CSS, and JavaScript

---

## Tech Stack

- **HTML5** — semantic layout and Open Graph meta tags
- **CSS3** — custom properties, Flexbox, and responsive mobile-first styling
- **JavaScript (Vanilla)** — config-driven rendering from `config.js`
- **Netlify** — free static hosting with HTTPS

---

## Project Structure

```text
society-site-management/
├── index.html   # Main page structure and preview meta tags
├── style.css    # Responsive mobile-first styles and brand theme
├── config.js    # Editable company details, contact info, and urgent notice
├── logo.png     # Highlighted company logo
└── README.md    # Project overview and documentation
```

---

## How to Run Locally

1. Download or clone this repository.
2. Double-click **`index.html`** to open it in any web browser.

---

## How to Update Content

1. Open **`config.js`** in any text editor.
2. Edit the values inside `SITE_CONFIG` (for example, `notice.title`, `notice.meta`, or `notice.showNotice`).
3. Save the file and re-upload the updated folder or zip to Netlify.
