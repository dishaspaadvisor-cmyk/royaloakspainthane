import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/businessInfo';

export function ContactHero() {
  return (
    <section className="border-b border-[#17120E]/10 bg-[#FAF8F4] py-12 dark:border-[#F7F3EC]/10 dark:bg-[#1E1813] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
            GET IN TOUCH
          </p>
          <h1 className="font-display text-balance text-4xl font-semibold leading-[1.08] text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
            Contact Royal Oak Spa Thane
          </h1>
          <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
            Planning a relaxing spa experience? Connect with Royal Oak Spa Thane to explore available massage treatments, check appointment availability and get directions to our spa.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BUSINESS_INFO.contact.primaryPhoneHref}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#17120E] px-6 py-3 text-sm font-semibold text-[#F7F3EC] transition-colors hover:bg-[#17120E]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] sm:w-auto dark:border dark:border-[#F7F3EC]/25"
            >
              <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={BUSINESS_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <Link
              to="/booking"
              className="inline-flex w-full items-center justify-center gap-2 border border-[#17120E]/20 px-6 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#B58B46] hover:text-[#B58B46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] sm:w-auto dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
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
