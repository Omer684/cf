import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { BRAND, formatPrice, STORE, waLink } from '../config.js';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';

export default function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [done, setDone] = useState(null);
  const shipping = subtotal >= STORE.freeShippingOver ? 0 : STORE.shippingFee;

  if (done) {
    return (
      <section className="wrap section confirm">
        <h1>Thank you for your order</h1>
        <p>Your order number is <strong>{done}</strong>. We have sent a confirmation to your email and will contact you to confirm delivery.</p>
        <Link to="/shop" className="btn">Continue shopping</Link>
      </section>
    );
  }

  if (!lines.length) {
    return (
      <section className="wrap section empty">
        <h1>Nothing to check out</h1>
        <Link to="/shop" className="btn">Shop now</Link>
      </section>
    );
  }

  const whatsappOrder = () => {
    const list = lines.map((l) => `• ${l.product.name} (${l.color}, ${l.size}) × ${l.qty} = ${formatPrice(l.qty * l.product.price)}`).join('\n');
    const msg = `Hi ${BRAND.name}, I would like to place this order:\n${list}\nShipping: ${shipping ? formatPrice(shipping) : 'Free'}\nTotal: ${formatPrice(subtotal + shipping)}`;
    window.open(waLink(msg), '_blank', 'noopener');
  };

  const submit = (e) => {
    e.preventDefault();
    const orderNo = 'ORD-' + Date.now().toString().slice(-7);
    // Hook point: send this order to your backend or payment provider here.
    clear();
    setDone(orderNo);
  };

  return (
    <section className="wrap section checkout">
      <h1>Checkout</h1>
      <div className="cart-grid">
        <form className="form" onSubmit={submit}>
          <h2>Contact</h2>
          <div className="form-row">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
          </div>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>

          <h2>Delivery</h2>
          <label>Address<input name="address" required autoComplete="street-address" /></label>
          <div className="form-row">
            <label>City<input name="city" required autoComplete="address-level2" /></label>
            <label>Postal code<input name="postal" autoComplete="postal-code" /></label>
          </div>
          <label>Order notes (optional)<textarea name="notes" rows="3" /></label>

          <h2>Payment</h2>
          <div className="payment-note">
            <label className="radio"><input type="radio" name="pay" defaultChecked /> Cash on delivery</label>
            <p className="muted small-print">Online payment can be connected here when your payment provider is set up.</p>
          </div>

          <button className="btn full" type="submit">Place order · {formatPrice(subtotal + shipping)}</button>
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          {lines.map((l) => (
            <div className="row" key={`${l.id}-${l.size}-${l.color}`}>
              <span>{l.product.name} × {l.qty}<br /><small className="muted">{l.color}, {l.size}</small></span>
              <span>{formatPrice(l.qty * l.product.price)}</span>
            </div>
          ))}
          <div className="row"><span>Shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
          <div className="row total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          <button type="button" className="btn wa full" onClick={whatsappOrder}><WhatsAppIcon size={18} /> Send order on WhatsApp</button>
        </aside>
      </div>
    </section>
  );
}
