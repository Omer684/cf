import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { BRAND } from '../config.js';
import { CATEGORIES } from '../data/products.js';

const slides = [
  { category: 'hoodies', title: BRAND.tagline, description: 'Hoodies, jackets, T-shirts and pants cut for real wear, not just photos.', action: 'Shop the collection', to: '/shop' },
  { category: 'jackets', title: 'Layer up in style.', description: 'Versatile jackets for cool days, late nights and everything in between.', action: 'Shop jackets', to: '/shop?cat=jackets' },
  { category: 'shirts', title: 'Everyday essentials.', description: 'Easy-to-wear T-shirts and shirts with clean cuts and effortless comfort.', action: 'Shop T-shirts & shirts', to: '/shop?cat=shirts' },
  { category: 'pants', title: 'Move your way.', description: 'Relaxed and tailored pants made to fit your everyday rotation.', action: 'Shop pants', to: '/shop?cat=pants' },
].map((s) => ({ ...s, ...CATEGORIES.find((c) => c.slug === s.category) }));

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const start = useRef(null);
  const root = useRef(null);
  const slide = slides[index];
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => { if (media.matches) setPlaying(false); };
    const visibility = () => setVisible(!document.hidden);
    media.addEventListener('change', change);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', change);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovering || focused || !visible) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => window.clearTimeout(timer);
  }, [index, playing, hovering, focused, visible]);

  const onTouchEnd = (e) => {
    if (!start.current) return;
    const { clientX, clientY } = e.changedTouches[0];
    const dx = clientX - start.current.x;
    const dy = clientY - start.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1);
    start.current = null;
  };

  return (
    <section className="hero hero-carousel" ref={root} aria-roledescription="carousel" aria-label="Featured collections"
      onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={(e) => { if (!root.current?.contains(e.relatedTarget)) setFocused(false); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="hero-visual"
        onTouchStart={(e) => { const t = e.touches[0]; start.current = { x: t.clientX, y: t.clientY }; }}
        onTouchEnd={onTouchEnd} onTouchCancel={() => { start.current = null; }}>
        {slides.map((s, i) => (
          <div key={s.category} className={`hero-frame hero-frame-${s.category}${i === index ? " current" : ""}`} aria-hidden={i !== index}>
            <img src={s.image} alt={s.imageAlt} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" />
          </div>
        ))}
      </div>
      <div className="wrap hero-layout">
        <div className="hero-copy" aria-live={playing && !hovering && !focused ? 'off' : 'polite'} aria-atomic="true">
          <p className="eyebrow">{BRAND.name} / {slide.name}</p>
          <h1>{slide.title}</h1>
          <p className="lead">{slide.description}</p>
          <div className="hero-actions">
            <Link to={slide.to} className="btn">{slide.action}</Link>
            <Link to="/about" className="btn ghost">Our story</Link>
          </div>
        </div>
        <div className="carousel-controls" aria-label="Slideshow controls">
          <button type="button" className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous slide"><ChevronLeft size={22} /></button>
          <div className="carousel-dots">
            {slides.map((s, i) => (
              <button key={s.category} type="button" className={i === index ? 'carousel-dot active' : 'carousel-dot'} aria-label={`Show ${s.name}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}><span /></button>
            ))}
          </div>
          <button type="button" className="carousel-arrow" onClick={() => move(1)} aria-label="Next slide"><ChevronRight size={22} /></button>
          <button type="button" className="carousel-arrow carousel-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
        </div>
      </div>
    </section>
  );
}
