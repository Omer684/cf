import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { BRAND, STORE } from '../config.js';
import logo from '../assets/logo.png';
import { useCart } from '../context/CartContext.jsx';
import { CATEGORIES } from '../data/products.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const { count } = useCart();
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const search = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setQ('');
    close();
  };

  return (
    <>
      <div className="announce">{STORE.announcement}</div>
      <header className="header">
        <div className="wrap header-inner">
          <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Menu size={22} /></button>
          <Link to="/" className="logo-link" onClick={close} aria-label={`${BRAND.name} home`}><img className="logo-img" src={logo} alt={BRAND.name} /></Link>
          <nav className="nav-desktop" aria-label="Main">
            <NavLink to="/shop">Shop all</NavLink>
            {CATEGORIES.map((c) => (
              <NavLink key={c.slug} to={`/shop?cat=${c.slug}`}>{c.name}</NavLink>
            ))}
            <NavLink to="/about">About</NavLink>
            <NavLink to="/help">Help</NavLink>
          </nav>
          <form className="search" onSubmit={search} role="search">
            <Search size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" />
          </form>
          <Link to="/cart" className="icon-btn cart-btn" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={22} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        </div>
      </header>

      <div className={open ? 'drawer open' : 'drawer'} aria-hidden={!open}>
        <div className="drawer-top">
          <img className="logo-img" src={logo} alt={BRAND.name} />
          <button className="icon-btn" aria-label="Close menu" onClick={close}><X size={22} /></button>
        </div>
        <nav className="drawer-nav">
          <NavLink to="/shop" onClick={close}>Shop all</NavLink>
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={`/shop?cat=${c.slug}`} onClick={close}>{c.name}</NavLink>
          ))}
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/help" onClick={close}>Help & Contact</NavLink>
        </nav>
      </div>
    </>
  );
}
