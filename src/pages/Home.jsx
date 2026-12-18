import { Link } from 'react-router-dom';
import { BRAND } from '../config.js';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Placeholder from '../components/Placeholder.jsx';

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.badge).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="hero-bg"><Placeholder label="Hero image" /></div>
        <div className="wrap hero-copy">
          <p className="eyebrow">New season</p>
          <h1>Layers for every day.</h1>
          <p className="lead">Hoodies, jackets, shirts and pants cut for real wear, not just photos.</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn">Shop the collection</Link>
            <Link to="/about" className="btn ghost">Our story</Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Shop by category</h2>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/shop?cat=${c.slug}`} className="cat-tile">
              <Placeholder label={c.name} product={{ colors: [{ hex: '#1f1f1f' }] }} />
              <div className="cat-text">
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Featured</h2>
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
