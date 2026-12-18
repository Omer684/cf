import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { BRAND, STORE } from '../config.js';
import logo from '../assets/logo.png';
import { useCart } from '../context/CartContext.jsx';
import { CATEGORIES } from '../data/products.js';

const links = [
  ['Shop all', '/shop'],
  ...CATEGORIES.map((c) => [c.name, `/shop?cat=${c.slug}`]),
  ['About', '/about'],
  ['Help', '/help'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [q, setQ] = useState('');
  const { count } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const menuButton = useRef(null);
  const searchButton = useRef(null);
  const drawer = useRef(null);
  const closeButton = useRef(null);
  const mobileInput = useRef(null);

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const keyHandler = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      if (e.key === 'Tab') {
        const controls = drawer.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', keyHandler);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keyHandler); };
  }, [open]);

  useEffect(() => {
    if (mobileSearch) mobileInput.current?.focus();
  }, [mobileSearch]);

  useEffect(() => {
    setOpen(false);
    setMobileSearch(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1151px)');
    const listener = () => { if (mq.matches) { setOpen(false); setMobileSearch(false); } };
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const search = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setQ('');
    setMobileSearch(false);
    close();
  };
  const active = (to) => {
    const [path, query] = to.split('?');
    if (path !== location.pathname) return false;
    if (path !== '/shop') return true;
    return (new URLSearchParams(query).get('cat') || '') === (new URLSearchParams(location.search).get('cat') || '');
  };
  const navLinks = (isDrawer = false) => links.map(([label, to]) => (
    <Link key={to} to={to} className={active(to) ? 'active' : undefined} aria-current={active(to) ? 'page' : undefined} onClick={isDrawer ? () => close() : undefined}>
      {isDrawer && label === 'Help' ? 'Help & Contact' : label}
    </Link>
  ));

  return (
    <>
      <div className="announce">{STORE.announcement}</div>
      <header className="header">
        <div className="wrap header-inner">
          <button ref={menuButton} className="icon-btn menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu size={24} /></button>
          <Link to="/" className="logo-link" aria-label={`${BRAND.name} home`}><img className="logo-img" src={logo} alt={BRAND.name} /></Link>
          <nav className="nav-desktop" aria-label="Main">{navLinks()}</nav>
          <form className="search" onSubmit={search} role="search">
            <Search size={18} aria-hidden="true" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search products" />
          </form>
          <button ref={searchButton} className="icon-btn mobile-search-btn" aria-label={mobileSearch ? 'Close search' : 'Open search'} aria-expanded={mobileSearch} aria-controls="mobile-search" onClick={() => setMobileSearch((s) => !s)}>{mobileSearch ? <X size={23} /> : <Search size={23} />}</button>
          <Link to="/cart" className="icon-btn cart-btn" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={23} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        </div>
        {mobileSearch && (
          <form id="mobile-search" className="wrap mobile-search" role="search" onSubmit={search} onKeyDown={(e) => { if (e.key === 'Escape') { setMobileSearch(false); searchButton.current?.focus(); } }}>
            <input ref={mobileInput} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hoodies, jackets, T-shirts…" aria-label="Search products" />
            <button className="icon-btn" type="submit" aria-label="Search"><Search size={22} /></button>
          </form>
        )}
      </header>

      {open && (
        <div className="drawer-overlay" onClick={() => close(true)}>
          <div id="mobile-menu" className="drawer open" ref={drawer} role="dialog" aria-modal="true" aria-label="Navigation" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top">
              <img className="logo-img" src={logo} alt={BRAND.name} />
              <button ref={closeButton} className="icon-btn" aria-label="Close menu" onClick={() => close(true)}><X size={24} /></button>
            </div>
            <nav className="drawer-nav" aria-label="Mobile navigation">{navLinks(true)}</nav>
          </div>
        </div>
      )}
    </>
  );
}
