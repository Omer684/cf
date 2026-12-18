// Sample catalogue. Replace names, prices and add real photos in `images`.
// Until photos are added, each product shows a styled placeholder.
export const CATEGORIES = [
  { slug: 'hoodies', image: new URL('../assets/hoodies.webp', import.meta.url).href, imageAlt: 'Model wearing a black pullover hoodie', name: 'Hoodies', blurb: 'Heavyweight fleece for everyday layers.' },
  { slug: 'jackets', image: new URL('../assets/jackets.webp', import.meta.url).href, imageAlt: 'Model wearing an olive jacket', name: 'Jackets', blurb: 'Outerwear built for weather and walks.' },
  { slug: 'shirts', image: new URL('../assets/shirts.webp', import.meta.url).href, imageAlt: 'Model wearing a plain off-white T-shirt', name: 'T-shirts & Shirts', blurb: 'Clean cuts in breathable cotton.' },
  { slug: 'pants', image: new URL('../assets/pants.webp', import.meta.url).href, imageAlt: 'Model wearing khaki cargo trousers', name: 'Pants', blurb: 'Tailored and relaxed fits that move with you.' },
];

export const PRODUCTS = [
  {
    id: 'hd-001', name: 'Core Heavyweight Hoodie', category: 'hoodies', price: 6500, compareAt: 7900, badge: 'Bestseller',
    colors: [{ name: 'Black', hex: '#141414' }, { name: 'Sand', hex: '#d8c9b1' }, { name: 'Forest', hex: '#2f4a3a' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'A structured 400 GSM fleece hoodie with a double-layer hood, ribbed cuffs and a relaxed fit that holds its shape wash after wash.',
    details: ['400 GSM cotton-blend fleece', 'Double-layer hood', 'Kangaroo pocket', 'Machine wash cold'],
  },
  {
    id: 'hd-002', name: 'Zip Through Hoodie', category: 'hoodies', price: 7200, badge: 'New',
    colors: [{ name: 'Charcoal', hex: '#3a3d40' }, { name: 'Off White', hex: '#efece6' }],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Full-length metal-free zip, soft brushed interior and clean seams. Easy to layer over a tee.',
    details: ['Brushed interior', 'Two side pockets', 'Metal-free zip', 'Machine wash cold'],
  },
  {
    id: 'hd-003', name: 'Oversized Graphic Hoodie', category: 'hoodies', price: 5900,
    colors: [{ name: 'Washed Black', hex: '#2a2a2a' }, { name: 'Clay', hex: '#b5846a' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'Dropped shoulders and a boxy silhouette with a discreet chest print.',
    details: ['Oversized fit', 'Printed chest graphic', 'Garment-dyed', 'Machine wash cold'],
  },
  {
    id: 'jk-001', name: 'Utility Field Jacket', category: 'jackets', price: 12900, compareAt: 14500, badge: 'Bestseller',
    colors: [{ name: 'Olive', hex: '#5b5f3e' }, { name: 'Black', hex: '#151515' }],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Cotton twill field jacket with four patch pockets, a snap placket and a water-resistant finish for light rain.',
    details: ['Cotton twill with water-resistant finish', 'Four patch pockets', 'Snap placket', 'Dry clean or cold wash'],
  },
  {
    id: 'jk-002', name: 'Lightweight Windbreaker', category: 'jackets', price: 8900, badge: 'New',
    colors: [{ name: 'Navy', hex: '#1d2a44' }, { name: 'Stone', hex: '#a9a49a' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Packable nylon shell with a drawcord hem. Ideal for cool evenings and travel.',
    details: ['Packable into its own pocket', 'Drawcord hem', 'Windproof nylon', 'Hand wash'],
  },
  {
    id: 'jk-003', name: 'Quilted Bomber', category: 'jackets', price: 11400,
    colors: [{ name: 'Black', hex: '#111111' }, { name: 'Burgundy', hex: '#5e1f2a' }],
    sizes: ['M', 'L', 'XL'],
    description: 'Lightly quilted bomber with ribbed collar and cuffs and a satin lining.',
    details: ['Satin lining', 'Ribbed collar and cuffs', 'Two zip pockets', 'Dry clean'],
  },
  {
    id: 'sh-001', name: 'Oxford Button-Down Shirt', category: 'shirts', price: 3900,
    colors: [{ name: 'White', hex: '#f5f5f2' }, { name: 'Sky', hex: '#a9c3d9' }],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Classic Oxford cotton with a soft collar and a tailored body that works with or without a tie.',
    details: ['100% cotton Oxford', 'Button-down collar', 'Single chest pocket', 'Machine wash'],
  },
  {
    id: 'sh-002', name: 'Relaxed Linen Shirt', category: 'shirts', price: 4300, badge: 'New',
    colors: [{ name: 'Natural', hex: '#e6dccb' }, { name: 'Black', hex: '#1b1b1b' }],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Breathable linen-blend shirt with a relaxed body and a single back pleat.',
    details: ['Linen-cotton blend', 'Relaxed fit', 'Back pleat', 'Cold wash, line dry'],
  },
  {
    id: 'sh-003', name: 'Essential Crew Tee', category: 'shirts', price: 1900,
    colors: [{ name: 'White', hex: '#fafafa' }, { name: 'Black', hex: '#101010' }, { name: 'Grey', hex: '#8c8f93' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Heavyweight 220 GSM cotton tee with reinforced neckline. The everyday basic, done properly.',
    details: ['220 GSM cotton', 'Reinforced neckline', 'Pre-shrunk', 'Machine wash'],
  },
  {
    id: 'pt-001', name: 'Tapered Cargo Pants', category: 'pants', price: 5600, badge: 'Bestseller',
    colors: [{ name: 'Khaki', hex: '#a08f6f' }, { name: 'Black', hex: '#161616' }],
    sizes: ['28', '30', '32', '34', '36'],
    description: 'Stretch cotton cargos with a tapered leg, six pockets and a comfortable mid-rise.',
    details: ['Cotton with 2% stretch', 'Six pockets', 'Tapered leg', 'Machine wash cold'],
  },
  {
    id: 'pt-002', name: 'Relaxed Jogger', category: 'pants', price: 4700,
    colors: [{ name: 'Heather Grey', hex: '#a7a9ac' }, { name: 'Navy', hex: '#1f2b40' }],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Soft brushed fleece joggers with an elasticated waist and cuffed ankles.',
    details: ['Brushed fleece', 'Drawcord waist', 'Cuffed ankle', 'Machine wash cold'],
  },
  {
    id: 'pt-003', name: 'Straight Chino', category: 'pants', price: 4900, badge: 'New',
    colors: [{ name: 'Stone', hex: '#c2b49b' }, { name: 'Olive', hex: '#5f6446' }],
    sizes: ['28', '30', '32', '34', '36'],
    description: 'Everyday chinos in a straight leg with a clean front and a little give for all-day comfort.',
    details: ['Cotton twill with stretch', 'Straight leg', 'Slant pockets', 'Machine wash'],
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
