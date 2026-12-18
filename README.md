# Custom Fit Store

Storefront for hoodies, jackets, shirts and pants. React + Vite, deploys to GitHub Pages.

## Run locally
    npm install
    npm run dev

## Before going live
1. **Brand details:** edit `src/config.js`. **Set `phone` to the brand's real WhatsApp number in international format (e.g. +92 3xx xxxxxxx).** Every WhatsApp button, the product 'Order on WhatsApp' link and the checkout 'Send order on WhatsApp' link are built from it. Also set email, address, Instagram and opening hours.
2. **Products:** edit `src/data/products.js`. Replace names, prices, colours, sizes and descriptions.
3. **Photos:** add image paths to each product's `images` list (put files in `public/products/`, e.g. `images: ['/products/hd-001-front.jpg']`). Until then, products show a coloured placeholder. Hero images can be added in `src/pages/Home.jsx` the same way.
4. **Policies:** check the shipping, returns and FAQ text in `src/pages/Help.jsx` matches what the client actually offers.
5. **Checkout:** orders currently use cash on delivery and are not sent anywhere. Connect `src/pages/Checkout.jsx` (the "Hook point" comment) to an email service or backend before launch.

## Deploy
Same as the portfolio: upload the whole project to the repo root (including the hidden `.github` folder), set **Settings > Pages > Source** to **GitHub Actions**, then check the Actions tab.

## Next (not included yet)
- Admin panel to manage products, orders and stock
- Online payment gateway
- Order emails and inventory tracking

## Branding
- Logo: `src/assets/logo.png` (cropped from the client's WhatsApp profile image; ask for the original file for sharper print and larger sizes). Favicon: `public/favicon.png`.
- Palette: black and white from the logo with a brass accent. Colours are CSS variables near the bottom of `src/styles.css`.
