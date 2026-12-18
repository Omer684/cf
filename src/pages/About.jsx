import { BRAND } from '../config.js';
import { CATEGORIES } from '../data/products.js';

export default function About() {
  return (
    <>
      <section className="wrap section about-page">
        <p className="eyebrow">About</p>
        <h1>Made for people who live in their clothes.</h1>
        <div className="about-grid">
          <p className="lead">{BRAND.name} makes hoodies, jackets, shirts and pants for everyday wear. We focus on fabric weight, honest fits and details that hold up after many washes.</p>
          <div>
            <p>Every piece starts with a simple question: would we wear this on a Monday morning and again on a weekend? If the answer is not a clear yes, it does not ship.</p>
            <p>Our range is small on purpose. We would rather make a few things well than fill a page with filler.</p>
          </div>
        </div>
      </section>
      <div className="about-banner">{CATEGORIES.map((c) => <img key={c.slug} src={c.image} alt={c.imageAlt} loading="lazy" />)}</div>
    </>
  );
}
