// Change brand details here. Everything on the site reads from this file.
export const BRAND = {
  name: 'BRAND NAME',            // replace with the client's brand name
  tagline: 'Built to last. Made to move.',
  email: 'hello@example.com',    // replace
  phone: '+92 300 0000000',      // replace
  whatsapp: 'https://wa.me/920000000000', // replace
  address: 'Islamabad, Pakistan',         // replace
  instagram: 'https://instagram.com/',    // replace
};

export const STORE = {
  currency: 'Rs.',
  freeShippingOver: 10000,   // orders above this ship free
  shippingFee: 250,
  announcement: 'Free shipping on orders over Rs. 10,000  ·  Easy 14-day returns',
};

export const formatPrice = (n) => `${STORE.currency} ${Number(n).toLocaleString('en-PK')}`;
