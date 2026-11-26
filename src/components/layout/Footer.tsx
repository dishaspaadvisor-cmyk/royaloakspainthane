import { MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';

export function Footer() {
  return (
    <footer className="border-t border-[#17120E]/12 bg-[#17120E] text-[#F7F3EC] dark:border-[#F7F3EC]/12">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Verified Pride Park Branch */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-semibold text-[#F7F3EC]">
              Royal Oak Spa Thane
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F3EC]/75">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="space-y-2 pt-1 text-xs leading-relaxed text-[#F7F3EC]/80">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                <span>{BUSINESS_INFO.primaryAddress.formatted}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                <a href={BUSINESS_INFO.contact.primaryPhoneHref} className="hover:text-[#B58B46]">
                  {BUSINESS_INFO.contact.primaryPhone}
                </a>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_INFO.hours.daily}</span>
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS_INFO.maps.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#B58B46] hover:underline"
                >
                  Google Business Profile &amp; Directions →
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#B58B46]">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F3EC]/80">
              {SITE_CONFIG.footerExploreLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="transition-colors hover:text-[#B58B46]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice & Policies */}
          <div>
            <h2 className="font-display text-lg font-semibold text-[#B58B46]">Sanctuary & Guides</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F3EC]/80">
              {SITE_CONFIG.footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="transition-colors hover:text-[#B58B46]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Actions & Theme */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#B58B46]">Appointments</h2>
            <p className="text-sm text-[#F7F3EC]/80">
              Open daily 10:00 AM – 11:00 PM. Strictly non-medical wellness & therapeutic bodywork.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#B58B46] px-4 py-2 text-xs font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90"
              >
                WhatsApp Reception
              </a>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center border border-[#F7F3EC]/25 px-4 py-2 text-xs font-semibold text-[#F7F3EC] transition-colors hover:border-[#B58B46] hover:text-[#B58B46]"
              >
                Request Booking
              </Link>
            </div>
            <div className="pt-2">
              <p className="mb-2 text-xs text-[#F7F3EC]/65">Appearance Mode</p>
              <ThemeSwitcher />
            </div>
          </div>
        </div>

        {/* Legal & Quiet Copyright Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F7F3EC]/12 pt-6 text-xs text-[#F7F3EC]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} · Primary domain{' '}
            <span className="text-[#F7F3EC]/85">royaloakspathane.com</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {SITE_CONFIG.footerLegalLinks.map((item) => (
              <Link key={item.href} to={item.href} className="hover:text-[#B58B46]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
