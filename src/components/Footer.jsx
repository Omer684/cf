import { Link } from 'react-router-dom';
import { BRAND, waLink } from '../config.js';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="logo-img footer-logo" src={logo} alt={BRAND.name} />
          <p className="muted">{BRAND.tagline}</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop?cat=hoodies">Hoodies</Link>
          <Link to="/shop?cat=jackets">Jackets</Link>
          <Link to="/shop?cat=shirts">T-shirts & Shirts</Link>
          <Link to="/shop?cat=pants">Pants</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/help">Shipping & Returns</Link>
          <Link to="/help">Size guide</Link>
          <Link to="/help">FAQ</Link>
          <Link to="/about">About us</Link>
        </div>
        <div>
          <h4>Contact</h4>
          {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
          <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a>
          {BRAND.instagram && <a href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          <span className="muted">{BRAND.address}</span>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span>Payments and shipping details shown at checkout.</span>
      </div>
    </footer>
  );
}
