import { BRAND, waLink } from '../config.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={waLink(`Hi ${BRAND.name}, I have a question.`)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon size={28} />
      <span>Chat with us</span>
    </a>
  );
}
