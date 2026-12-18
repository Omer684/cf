import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const q = (params.get('q') || '').trim().toLowerCase();
  const [sort, setSort] = useState('featured');

  const list = useMemo(() => {
    let out = PRODUCTS.filter((p) =>
      (cat === 'all' || p.category === cat) &&
      (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.includes(q) || (p.category === 'shirts' && /^(tees?|t[- ]?shirts?)$/.test(q) && /tee|t[- ]?shirt/i.test(p.name)))
    );
    if (sort === 'low') out = [...out].sort((a, b) => a.price - b.price);
    if (sort === 'high') out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [cat, q, sort]);

  const current = CATEGORIES.find((c) => c.slug === cat);
  const setCat = (slug) => {
    const next = new URLSearchParams(params);
    next.delete('cat');
    if (slug !== 'all') next.set('cat', slug);
    setParams(next);
  };

  return (
    <section className="wrap section shop">
      <div className="page-head">
        <h1>{q ? `Results for "${q}"` : current ? current.name : 'All products'}</h1>
        <p className="muted">{current ? current.blurb : `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`}</p>
      </div>

      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by category">
          <button className={cat === 'all' ? 'chip on' : 'chip'} aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.slug} className={cat === c.slug ? 'chip on' : 'chip'} aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.name}</button>
          ))}
        </div>
        <label className="sort">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      {list.length ? (
        <div className="grid">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty">
          <p>No products match your search.</p>
          <Link to="/shop" className="btn">Clear filters</Link>
        </div>
      )}
    </section>
  );
}
