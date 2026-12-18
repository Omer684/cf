# Custom Fit Store — responsive refresh

React + Vite storefront for hoodies, jackets, T-shirts, shirts and pants. Includes a responsive four-image carousel, mobile search and navigation, cart, and direct WhatsApp checkout.

## Run locally
    npm ci
    npm run dev

## Build
    npm run build
    npm run preview

## Deploy on GitHub Pages
Upload the project contents (not the ZIP itself, and not node_modules) to the existing repository root. Include the hidden `.github/workflows/deploy.yml` file, `src`, `public`, `package.json`, `package-lock.json`, `index.html` and `vite.config.js`. Vite uses relative paths and hash routing so this works in a GitHub Pages repo subfolder such as `/cf/`. In repository **Settings > Pages > Source**, choose **GitHub Actions**. Pushing to main triggers the included workflow.

## Before going live
- **WhatsApp:** The supplied number (+92 330 0697985) is configured in `src/config.js`. The floating chat button, footer, support form, product order buttons and checkout all use that number.
- **Contact details:** Add the real email, social links, opening hours and business address to `src/config.js` when confirmed. Unprovided placeholder details are hidden.
- **Catalogue:** The inherited dataset in `src/data/products.js` is a sample catalogue. Confirm all names, stock, sizes, prices, descriptions and fabrics with the brand before publishing.
- **Product photography:** No actual product photos were supplied. Add them to `public/products/`, then add `images: ['products/hd-001-front.jpg']` to the corresponding product in `src/data/products.js`. Relative paths work under the GitHub Pages repository subpath. Cards without photos display an explicit fallback.
- **Campaign images:** Four illustrative AI-generated fashion photographs are included in `src/assets/{hoodies,jackets,shirts,pants}.webp`. Generated for the homepage/category visuals as neutral streetwear editorial portraits, not actual Custom Fit inventory photos. Replace them with brand photography when available. The category entries and images are in `src/data/products.js`.
- **Policies:** Existing shipping fees, free-shipping threshold, return window, FAQs and cash-on-delivery policy are retained from the supplied project. Confirm these details with the brand before launch.
- **Order flow:** The static website builds a WhatsApp message with the cart and customer delivery information. The customer reviews and presses Send in WhatsApp; the brand confirms the order manually. It does not silently submit orders, process payment, or send email confirmations. The cart remains intact until the customer removes items.

## Features
- Responsive carousel with auto-advance, swipe, next/previous, direct slide selection, pause/play, and reduced-motion support.
- Mobile menu with keyboard/focus handling and visible search.
- Responsive shop grids, product options, cart and checkout.
- Centralised WhatsApp contact links.
- Original brand logo and black/white/brass palette preserved.

## Brand asset files
- `src/assets/logo.png` (original logo from the supplied project)
- `public/favicon.png` (original favicon)
- `src/assets/*.webp` (illustrative, locally hosted, compressed campaign images)

## Validation
Production build completed successfully. Browser-tested using a local static server under a simulated GitHub Pages `/cf/` subdirectory, with Chromium at viewport widths 320, 375, 390, 768, 1024, 1280 and 1440 px. Checked the home page, shop and category filters, product pages, cart, checkout, about and help pages for horizontal overflow and runtime errors; performed carousel navigation, cart and WhatsApp checkout checks. WhatsApp links were inspected without actually sending messages.
