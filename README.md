# Brand Store

Storefront for hoodies, jackets, shirts and pants. React + Vite, deploys to GitHub Pages.

## Run locally
    npm install
    npm run dev

## Before going live
1. **Brand details:** edit `src/config.js` (name, email, phone, WhatsApp, address, Instagram, shipping rules).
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
