import { MessageCircle, CalendarCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

export default function BottomActionBar() {
  return (
    <div className="bottom-action-bar" role="region" aria-label="Quick actions">
      <div className="bottom-action-inner">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--secondary"
        >
          <MessageCircle size={18} color="#355A43" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a href="#free-trial" className="btn btn--primary">
          <CalendarCheck size={18} aria-hidden="true" />
          <span>Book Free Trial</span>
        </a>
      </div>
    </div>
  );
}
