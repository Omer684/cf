import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { BRAND, formatPrice, STORE, waLink } from '../config.js';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';

export default function Checkout() {
  const { lines, subtotal } = useCart();
  const [orderLink, setOrderLink] = useState('');
  const shipping = subtotal >= STORE.freeShippingOver ? 0 : STORE.shippingFee;

  if (!lines.length) {
    return (
      <section className="wrap section empty">
        <h1>Nothing to check out</h1>
        <Link to="/shop" className="btn">Shop now</Link>
      </section>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const details = new FormData(e.currentTarget);
    const list = lines.map((l) => `• ${l.product.name} (${l.color}, size ${l.size}) × ${l.qty} = ${formatPrice(l.qty * l.product.price)}`).join('\n');
    const msg = [
      `Hi ${BRAND.name}, I would like to place this order:`,
      list,
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping: ${shipping ? formatPrice(shipping) : 'Free'}`,
      `Total: ${formatPrice(subtotal + shipping)}`,
      '',
      `Name: ${details.get('name')}`,
      `Phone: ${details.get('phone')}`,
      details.get('email') ? `Email: ${details.get('email')}` : '',
      `Delivery address: ${details.get('address')}, ${details.get('city')}${details.get('postal') ? ', ' + details.get('postal') : ''}`,
      'Payment: Cash on delivery (please confirm)',
      details.get('notes') ? `Notes: ${details.get('notes')}` : '',
      'Please confirm stock, final total and delivery details.',
    ].filter(Boolean).join('\n');
    const url = waLink(msg);
    setOrderLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="wrap section checkout">
      <h1>Checkout</h1>
      <p className="muted checkout-intro">Complete your details to send an order request directly to Custom Fit on WhatsApp.</p>
      <div className="cart-grid">
        <form id="checkout-form" className="form" onSubmit={submit} onChange={() => setOrderLink('')}>
          <h2>Contact</h2>
          <div className="form-row">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Phone<input name="phone" type="tel" inputMode="tel" required autoComplete="tel" /></label>
          </div>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
          <h2>Delivery</h2>
          <label>Address<input name="address" required autoComplete="street-address" /></label>
          <div className="form-row">
            <label>City<input name="city" required autoComplete="address-level2" /></label>
            <label>Postal code (optional)<input name="postal" inputMode="numeric" autoComplete="postal-code" /></label>
          </div>
          <label>Order notes (optional)<textarea name="notes" rows="3" /></label>
          <h2>Payment</h2>
          <div className="payment-note">
            <p><strong>Cash on delivery</strong></p>
            <p className="muted small-print">The store will confirm availability, delivery cost and the final total on WhatsApp. No online payment is taken.</p>
          </div>
          <p className="checkout-total"><span>Estimated total</span><strong>{formatPrice(subtotal + shipping)}</strong></p>
          <button className="btn wa full" type="submit"><WhatsAppIcon size={20} /> Send order on WhatsApp</button>
          {orderLink && <div className="confirm-msg" role="status">
            Review your message in WhatsApp and tap Send. Your order is not confirmed until the store replies. <a className="link" href={orderLink} target="_blank" rel="noreferrer">Open WhatsApp again</a>.
          </div>}
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          {lines.map((l) => (
            <div className="row" key={`${l.id}-${l.size}-${l.color}`}>
              <span>{l.product.name} × {l.qty}<br /><small className="muted">{l.color}, {l.size}</small></span>
              <span>{formatPrice(l.qty * l.product.price)}</span>
            </div>
          ))}
          <div className="row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="row"><span>Estimated shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
          <div className="row total"><span>Estimated total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          <Link to="/cart" className="link center">Edit cart</Link>
        </aside>
      </div>
    </section>
  );
}
