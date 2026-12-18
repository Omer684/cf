// Change brand details here. Everything on the site reads from this file.
export const BRAND = {
  name: 'CUSTOM FIT',
  tagline: 'Quality meets style.',
  email: '',                            // Set when the brand provides an email
  // International format. WhatsApp links are built from this number.
  phone: '+92 330 0697985',            // Brand WhatsApp number
  hours: '',                            // Confirm opening hours with the brand
  address: 'Pakistan',                 // replace
  instagram: '',                        // Add the brand's verified profile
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
