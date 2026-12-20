'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { PortalIcon } from './PortalIcon';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/schemes', label: 'Schemes' },
  { href: '/grievances', label: 'Grievances' },
  { href: '/dashboard/student', label: 'Dashboards' },
  { href: '/admin', label: 'Officer / Admin' },
];

export function AppHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-portal-surface border-b border-portal-border sticky top-0 z-30 shadow-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 bg-portal-primary text-portal-primary-fg px-3 py-2 rounded-md font-semibold"
      >
        Skip to main content
      </a>

      <div className="h-1 w-full portal-tricolor-bar" aria-hidden="true" />
      <AccessibilityToolbar />

      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-11 h-11 rounded-xl bg-portal-primary text-portal-primary-fg flex items-center justify-center shadow-sm group-hover:bg-portal-primary-hover transition-colors">
            <PortalIcon name="emblem" className="w-6 h-6" />
          </span>
          <div>
            <p className="font-bold text-base sm:text-lg text-portal-heading leading-tight tracking-tight">
              National Citizen Services Portal
            </p>
            <p className="text-xs text-portal-muted">
              Unified Digital Welfare, Services &amp; Grievance Redressal
            </p>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href ||
                  (link.href === '/dashboard/student' && pathname.startsWith('/dashboard'));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-portal-accent text-portal-heading border border-portal-border'
                    : 'text-portal-text hover:bg-portal-surface-alt'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            aria-current={pathname === '/login' ? 'page' : undefined}
            className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-portal-primary text-portal-primary-fg hover:bg-portal-primary-hover border border-portal-primary transition-colors"
          >
            Citizen Sign In
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden px-3 py-2 rounded-lg border border-portal-border bg-portal-surface text-portal-text text-sm font-semibold"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-portal-border bg-portal-surface px-4 py-3 space-y-1.5"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  active
                    ? 'bg-portal-accent text-portal-heading border border-portal-border'
                    : 'text-portal-text hover:bg-portal-surface-alt'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-center bg-portal-primary text-portal-primary-fg"
          >
            Citizen Sign In
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
