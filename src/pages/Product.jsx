import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct, PRODUCTS } from '../data/products.js';
import { BRAND, formatPrice, waLink } from '../config.js';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Product() {
  const { id } = useParams();
  return <ProductDetails key={id} product={getProduct(id)} />;
}

function ProductDetails({ product }) {
  const { add } = useCart();
  const navigate = useNavigate();
  const [color, setColor] = useState(product?.colors[0]?.name);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="wrap section">
        <h1>Product not found</h1>
        <Link to="/shop" className="btn">Back to shop</Link>
      </section>
    );
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const addToCart = () => {
    if (!size) { setError('Please select a size.'); return; }
    add(product, size, color, qty);
    setError('');
    setAdded(true);
  };

  const orderOnWhatsApp = () => {
    if (!size) { setError('Please select a size.'); return; }
    const msg = `Hi ${BRAND.name}, I would like to order:\n${product.name}\nColour: ${color}\nSize: ${size}\nQuantity: ${qty}\nPrice: ${formatPrice(product.price * qty)}`;
    window.open(waLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="wrap pdp">
        <div className="pdp-media">
          <ProductImage product={product} eager />
        </div>
        <div className="pdp-info">
          <p className="crumb"><Link to={`/shop?cat=${product.category}`}>{product.category}</Link></p>
          <h1>{product.name}</h1>
          <p className="price big">
            {formatPrice(product.price)}
            {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
          </p>

          <div className="opt">
            <span className="opt-label">Colour: <strong>{color}</strong></span>
            <div className="colors">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  className={c.name === color ? 'swatch on' : 'swatch'}
                  style={{ background: c.hex }}
                  aria-label={c.name} aria-pressed={c.name === color}
                  onClick={() => { setColor(c.name); setAdded(false); }}
                />
              ))}
            </div>
          </div>

          <div className="opt">
            <span className="opt-label">Size: <strong>{size || 'Select'}</strong></span>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button key={s} className={s === size ? 'size on' : 'size'} aria-pressed={s === size} onClick={() => { setSize(s); setError(''); setAdded(false); }}>{s}</button>
              ))}
            </div>
            <Link to="/help" className="link small">Size guide</Link>
          </div>

          <div className="buy">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
            </div>
            <button className="btn full" onClick={addToCart}>Add to cart</button>
          </div>
          <button className="btn wa full" onClick={orderOnWhatsApp}><WhatsAppIcon size={18} /> Order on WhatsApp</button>
          {error && <p className="error" role="alert">{error}</p>}
          {added && (
            <p className="added" role="status">
              Added to cart. <Link to="/cart">View cart</Link> or <button className="link inline" onClick={() => navigate('/shop')}>keep shopping</button>
            </p>
          )}

          {!product.images?.[0] && <p className="muted small-print">Actual item photos are being added. Ask us for photos and availability on WhatsApp before ordering.</p>}
          <p className="desc">{product.description}</p>
          <ul className="details">
            {product.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="muted small-print">Free shipping over Rs. 10,000. Returns accepted within 14 days, unworn with tags.</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head"><h2>You may also like</h2></div>
          <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </>
  );
}
