import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/businessInfo';

export function MobileStickyActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid h-12 grid-cols-3 border-t border-[#17120E]/15 bg-[#17120E] text-[#F7F3EC] md:hidden dark:border-[#F7F3EC]/15">
      <a
        href={BUSINESS_INFO.contact.primaryPhoneHref}
        className="flex items-center justify-center gap-1.5 border-r border-[#F7F3EC]/12 text-xs font-medium whitespace-nowrap transition-colors hover:text-[#B58B46]"
      >
        <Phone className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={BUSINESS_INFO.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 border-r border-[#F7F3EC]/12 text-xs font-medium whitespace-nowrap transition-colors hover:text-[#B58B46]"
      >
        <MessageCircle className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/booking"
        className="flex items-center justify-center gap-1.5 bg-[#B58B46] text-xs font-semibold text-[#17120E] whitespace-nowrap"
      >
        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Book</span>
      </Link>
    </div>
  );
}
