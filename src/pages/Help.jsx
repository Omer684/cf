import { useState } from 'react';
import { BRAND, waLink } from '../config.js';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';

const FAQ = [
  ['How long does delivery take?', 'Orders are usually delivered within 3 to 5 working days in major cities and 5 to 8 days elsewhere. We will confirm the timeline when we contact you.'],
  ['What is your return policy?', 'You can return unworn items with tags within 14 days of delivery. Contact us to start a return.'],
  ['How do I choose my size?', 'Each product lists its fit and size range. If you are between sizes, we recommend sizing up for hoodies and jackets and staying true to size for shirts and pants.'],
  ['Can I change or cancel my order?', 'Yes, within 6 hours of placing it. Call or message us on WhatsApp with your order number.'],
  ['How do I care for my garments?', 'Check the care label on each item. Most pieces are machine washed cold and dried flat or on low heat.'],
];

export default function Help() {
  const [messageLink, setMessageLink] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const url = waLink(`Hi ${BRAND.name}, my name is ${form.get('name')}.\n${form.get('message')}`);
    setMessageLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="wrap section">
        <p className="eyebrow">Help</p>
        <h1>Shipping, returns and FAQ</h1>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap section contact-page">
        <div className="contact-info">
          <h2>Contact us</h2>
          {BRAND.email && <p><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>}
          <p><a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a></p>
          <p><a href={waLink(`Hi ${BRAND.name}, I have a question.`)} target="_blank" rel="noreferrer">Message on WhatsApp</a></p>
          {BRAND.hours && <p className="muted">Open {BRAND.hours}</p>}
        </div>
        <form className="form" onSubmit={submit} onChange={() => setMessageLink('')}>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn wa" type="submit"><WhatsAppIcon size={18} /> Continue on WhatsApp</button>
          {messageLink && <p className="confirm-msg" role="status">Review and send the message in WhatsApp. <a className="link" href={messageLink} target="_blank" rel="noreferrer">Open WhatsApp again</a>.</p>}
        </form>
      </section>
    </>
  );
}
