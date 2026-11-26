import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/businessInfo';

export function ContactCTA() {
  return (
    <section className="bg-[#17120E] py-14 text-[#F7F3EC] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Plan Your Visit
            </p>
            <h2 className="font-display text-balance text-3xl font-semibold sm:text-4xl">
              Your Next Relaxing Experience Starts Here
            </h2>
            <p className="text-sm leading-relaxed text-[#F7F3EC]/80">
              Contact Royal Oak Spa Thane to explore our available treatments and plan your visit.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.contact.primaryPhoneHref}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#F7F3EC]/25 px-5 py-3 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#B58B46] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={BUSINESS_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/booking"
              className="inline-flex w-full items-center justify-center gap-2 border border-[#F7F3EC]/25 px-5 py-3 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#B58B46] hover:text-[#B58B46] sm:w-auto"
            >
              <Calendar className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
