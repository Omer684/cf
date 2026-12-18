import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import { ArrowUpRight } from 'lucide-react';

export default function Home() {
  const featured = CATEGORIES.map((c) => PRODUCTS.find((p) => p.category === c.slug && p.badge) || PRODUCTS.find((p) => p.category === c.slug)).filter(Boolean);
  return (
    <>
      <HeroCarousel />

      <section className="wrap section">
        <div className="section-head">
          <h2>Shop by category</h2>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/shop?cat=${c.slug}`} className="cat-tile">
              <div className="cat-media"><img src={c.image} alt={c.imageAlt} loading="lazy" decoding="async" /></div>
              <div className="cat-text">
                <h3>{c.name}<ArrowUpRight size={18} aria-hidden="true" /></h3>
                <p>{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="collection-note muted small-print">Collection imagery is illustrative; ask on WhatsApp for actual item photos.</p>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Featured pieces</h2>
          <Link to="/shop" className="link">View all →</Link>
        </div>
        <div className="grid">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="promise">
        <div className="wrap promise-grid">
          <div><h3>Free shipping</h3><p>On orders over Rs. 10,000 across Pakistan.</p></div>
          <div><h3>14-day returns</h3><p>Change your mind? Return unworn items within 14 days.</p></div>
          <div><h3>Fabric first</h3><p>Every piece is made from weights and fabrics we would wear ourselves.</p></div>
        </div>
      </section>
    </>
  );
}
