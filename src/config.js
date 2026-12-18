// Change brand details here. Everything on the site reads from this file.
export const BRAND = {
  name: 'CUSTOM FIT',
  tagline: 'Quality meets style.',
  email: 'hello@example.com',          // replace with the brand's email
  // International format. WhatsApp links are built from this number.
  phone: '+92 300 0000000',            // REPLACE with the brand's WhatsApp number
  hours: '9:00 AM – 6:00 PM',          // from the WhatsApp Business profile; confirm days
  address: 'Pakistan',                 // replace
  instagram: 'https://instagram.com/', // replace
};

export const STORE = {
  currency: 'Rs.',
  freeShippingOver: 10000,
  shippingFee: 250,
  announcement: 'Free shipping on orders over Rs. 10,000  ·  Order easily on WhatsApp',
};

const digits = BRAND.phone.replace(/\D/g, '');
export const WHATSAPP_NUMBER = digits;
export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const formatPrice = (n) => `${STORE.currency} ${Number(n).toLocaleString('en-PK')}`;
