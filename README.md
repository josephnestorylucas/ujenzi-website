# Ujenzi Solving Company Limited — Official Website

> **Quality Building Materials at Affordable Prices**  
> Dar es Salaam, Tanzania

---

## Overview

This is the official static product showcase website for **Ujenzi Solving Company Limited**, a hardware and building materials supplier based in Mbezi Luguruni, Dar es Salaam, Tanzania.

The website serves as a **digital catalogue** — customers browse products, view prices, and place orders instantly via WhatsApp. No shopping cart, no checkout, no login required.

---

## Live Features

- Browse **200+ building materials** across 11+ categories
- **Live search** — filters products as you type
- **Category filter** — one click to narrow down products
- **WhatsApp ordering** — every product generates a pre-filled order message
- **Product detail modal** — full image, description, price, and order button
- **Contact page** — WhatsApp message form + embedded Google Map
- **Admin panel** — manage products and company info locally, export JSON
- Fully **responsive** — works on mobile, tablet, and desktop

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom, no framework) |
| Logic | Vanilla JavaScript (ES6) |
| Data | JSON files (`products.json`, `settings.json`) |
| Icons | Font Awesome 6.5 |
| Fonts | Poppins + Inter (Google Fonts) |
| Hosting | GitHub Pages / Netlify / Namecheap |

No backend. No database. No build tool required.

---

## Project Structure

```
ujenzi-website/
│
├── index.html              # Homepage
├── products.html           # Full product catalogue
├── contact.html            # Contact page
│
├── css/
│   ├── style.css           # Main styles & design system
│   └── responsive.css      # Breakpoints (1024 / 768 / 480 / 360px)
│
├── js/
│   ├── app.js              # Core: data loading, search, modal, settings
│   ├── products.js         # Product rendering & filter logic
│   └── contact.js          # WhatsApp contact form
│
├── data/
│   ├── products.json       # All product data
│   └── settings.json       # Company info (phone, email, address, socials)
│
├── img/
│   ├── ujenzi-logo.svg     # Company logo
│   └── product01-09.png    # Product images
│
└── admin/
    ├── index.html          # Admin dashboard
    ├── admin.css           # Admin styles
    └── admin.js            # Add / edit / delete products, export JSON
```

---

## Color Palette

| Role | Hex |
|---|---|
| Primary (navy) | `#1e2541` |
| Accent (gold) | `#e5a03b` |
| Background | `#f9fafc` |
| WhatsApp green | `#25D366` |
| White | `#ffffff` |

---

## Product Categories

Cement · Steel · Paint · Roofing · Tiles · Electrical · Plumbing · Tools · Water Tanks · Doors · Windows

---

## How WhatsApp Ordering Works

1. Customer clicks **"Order on WhatsApp"** on any product card or modal.
2. WhatsApp opens with a pre-filled message:

```
Hello,

I would like to order:

Product: Dangote Cement
Price: TZS 18,500

Please assist me.
```

3. The sales team receives the inquiry instantly and continues the conversation.

---

## Admin Panel

The admin panel (`/admin/`) is a **local management interface** — no server needed.

| Action | Description |
|---|---|
| Add Product | Fill in form → saved to browser storage |
| Edit Product | Click edit on any row → pre-fills form |
| Delete Product | Click delete → removes from list |
| Export JSON | Downloads updated `products.json` → upload to replace live file |
| Company Settings | Update phone, email, address, socials → export `settings.json` |

> All changes are stored in `localStorage`. To publish updates, export the JSON files and replace them on your hosting.

---

## Running Locally

The site uses `fetch()` to load JSON data, so it requires a local HTTP server (not `file://`).

**Option 1 — VS Code Live Server**
Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer), right-click `index.html` → *Open with Live Server*.

**Option 2 — Node.js**
```bash
npx serve .
```

**Option 3 — Python**
```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Deployment

The site is fully static and can be hosted anywhere:

- **GitHub Pages** — push to a repo, enable Pages in Settings
- **Netlify** — drag and drop the project folder
- **Vercel** — connect your GitHub repo
- **Namecheap / cPanel shared hosting** — upload via FTP

---

## Contact Information

**Ujenzi Solving Company Limited**  
Mbezi Luguruni, Dar es Salaam, Tanzania  
📞 +255 688 362 449  
📧 ujenzisolving@gmail.com  
💬 [WhatsApp](https://wa.me/255688362449)

---

## Developer

Built and maintained by:

**Joseph Nestory**  
📞 0758 507 862  
📧 [josephnestorylucas@gmail.com](mailto:josephnestorylucas@gmail.com)

---

© 2026 Ujenzi Solving Company Limited. All Rights Reserved.
