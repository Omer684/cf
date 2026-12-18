import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, STORE } from '../config.js';
import Placeholder from '../components/Placeholder.jsx';

export default function Cart() {
  const { lines, update, remove, subtotal } = useCart();
  const shipping = subtotal === 0 || subtotal >= STORE.freeShippingOver ? 0 : STORE.shippingFee;

  if (!lines.length) {
    return (
      <section className="wrap section empty">
        <h1>Your cart is empty</h1>
        <p className="muted">Find something you will wear all week.</p>
        <Link to="/shop" className="btn">Shop now</Link>
      </section>
    );
  }

  return (
    <section className="wrap section cart">
      <h1>Cart</h1>
      <div className="cart-grid">
        <ul className="lines">
          {lines.map((l, i) => (
            <li key={`${l.id}-${l.size}-${l.color}`} className="line">
              <div className="line-media">
                {l.product.images?.[0] ? <img src={l.product.images[0]} alt={l.product.name} /> : <Placeholder product={l.product} />}
              </div>
              <div className="line-info">
                <Link to={`/product/${l.product.id}`} className="line-name">{l.product.name}</Link>
                <p className="muted">{l.color} · Size {l.size}</p>
                <p>{formatPrice(l.product.price)}</p>
                <div className="line-actions">
                  <div className="qty">
                    <button onClick={() => update(i, l.qty - 1)} aria-label="Decrease">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => update(i, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <button className="icon-btn" onClick={() => remove(i)} aria-label="Remove item"><Trash2 size={18} /></button>
                </div>
              </div>
              <p className="line-total">{formatPrice(l.qty * l.product.price)}</p>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="row"><span>Shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
          <div className="row total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          {shipping > 0 && (
            <p className="muted small-print">Add {formatPrice(STORE.freeShippingOver - subtotal)} more for free shipping.</p>
          )}
          <Link to="/checkout" className="btn full">Checkout</Link>
          <Link to="/shop" className="link center">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
