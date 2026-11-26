import * as Dialog from '@radix-ui/react-dialog';
import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-[#17120E]/10 bg-[#F7F3EC]/95 backdrop-blur-sm dark:border-[#F7F3EC]/10 dark:bg-[#17120E]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-[#17120E] whitespace-nowrap shrink-0 transition-colors hover:text-[#B58B46] focus-visible:outline-2 focus-visible:outline-[#B58B46] dark:text-[#F7F3EC]"
        >
          Royal Oak Spa
        </Link>

        {/* Zone 2: 5 concise single-line links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {SITE_CONFIG.navLinks.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B58B46] ${
                  active
                    ? 'text-[#B58B46] underline decoration-[#B58B46] underline-offset-8'
                    : 'text-[#17120E]/85 hover:text-[#B58B46] dark:text-[#F7F3EC]/85 dark:hover:text-[#B58B46]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center justify-center bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B58B46]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46]"
          >
            Book Session
          </Link>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#17120E]/15 text-[#17120E] transition-colors hover:border-[#B58B46] md:hidden dark:border-[#F7F3EC]/20 dark:text-[#F7F3EC]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[#17120E]/70 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between bg-[#F7F3EC] p-6 text-[#17120E] shadow-2xl dark:bg-[#17120E] dark:text-[#F7F3EC]">
                <div>
                  <div className="flex items-center justify-between border-b border-[#17120E]/10 pb-4 dark:border-[#F7F3EC]/10">
                    <Dialog.Title className="font-display text-xl font-semibold">
                      Royal Oak Spa
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="inline-flex h-10 w-10 items-center justify-center border border-[#17120E]/15 dark:border-[#F7F3EC]/20"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
                    {[
                      { label: 'Home', href: '/' },
                      ...SITE_CONFIG.navLinks,
                      { label: 'Branches', href: '/branches' },
                      { label: 'Offers', href: '/offers' },
                      { label: 'Contact', href: '/contact' },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2.5 text-base font-medium transition-colors hover:text-[#B58B46]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="space-y-4 border-t border-[#17120E]/10 pt-5 dark:border-[#F7F3EC]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#17120E]/70 dark:text-[#F7F3EC]/70">
                      Theme
                    </span>
                    <ThemeSwitcher />
                  </div>

                  <Link
                    to="/booking"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center bg-[#B58B46] px-4 py-3 text-sm font-semibold text-[#17120E]"
                  >
                    Book Session
                  </Link>

                  <a
                    href={BUSINESS_INFO.contact.primaryPhoneHref}
                    className="flex w-full items-center justify-center gap-2 border border-[#17120E]/20 px-4 py-2.5 text-sm font-medium dark:border-[#F7F3EC]/20"
                  >
                    <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.contact.primaryPhone}</span>
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
