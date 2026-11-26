import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPrimaryBranch } from '../../data/branches';
import { BUSINESS_INFO } from '../../data/businessInfo';

export function ContactInformation() {
  const branch = getPrimaryBranch();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
          Direct Reception Details
        </p>
        <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
          Spa Address &amp; Contact Information
        </h2>
      </div>

      {/* Contact Information Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B58B46]">
                Spa Address
              </p>
              <p className="text-sm leading-relaxed text-[#17120E] dark:text-[#F7F3EC]">
                {BUSINESS_INFO.primaryAddress.formatted}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B58B46]">
                  Phone Number
                </p>
                <a
                  href={BUSINESS_INFO.contact.primaryPhoneHref}
                  className="block text-sm font-medium tabular-nums text-[#17120E] hover:text-[#B58B46] dark:text-[#F7F3EC]"
                >
                  {BUSINESS_INFO.contact.primaryPhone}
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B58B46]">
                  WhatsApp
                </p>
                <a
                  href={BUSINESS_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm font-medium tabular-nums text-[#17120E] hover:text-[#B58B46] dark:text-[#F7F3EC]"
                >
                  {BUSINESS_INFO.contact.whatsappNumber}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B58B46]">
                  Email
                </p>
                <a
                  href={`mailto:${BUSINESS_INFO.contact.email}`}
                  className="block truncate text-sm font-medium text-[#17120E] hover:text-[#B58B46] dark:text-[#F7F3EC]"
                >
                  {BUSINESS_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B58B46]">
                  Opening Hours
                </p>
                <p className="text-sm font-medium tabular-nums text-[#17120E] dark:text-[#F7F3EC]">
                  {BUSINESS_INFO.hours.daily}
                </p>
                <p className="text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                  {BUSINESS_INFO.hours.days}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Branch Information */}
      <div className="border border-[#17120E]/15 bg-[#17120E] p-6 text-[#F7F3EC]">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
          Verified Flagship Branch
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold">
          {BUSINESS_INFO.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#F7F3EC]/80">
          {BUSINESS_INFO.primaryAddress.formatted}.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#F7F3EC]/65">
          {branch.accessNotes}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#F7F3EC]/12 pt-4 text-xs">
          <Link
            to={`/branches/${branch.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#B58B46] hover:underline"
          >
            <span>Branch Profile &amp; Landmarks</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={BUSINESS_INFO.maps.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#F7F3EC]/85 hover:text-[#B58B46]"
          >
            Official Google Profile →
          </a>
        </div>
      </div>
    </div>
  );
}
