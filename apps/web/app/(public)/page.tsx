'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { CATEGORY_METADATA, HealthCheckResponseSchema } from '@gov-portal/shared';
import { useAccessibility } from '@/components/AccessibilityProvider';
import { PortalIcon } from '@/components/PortalIcon';

const CONFIGURED_API_URL = process.env.NEXT_PUBLIC_API_URL;

const PORTAL_PILLARS = [
  {
    title: '4 Citizen Segments',
    detail: 'Tailored hubs for students, farmers, senior citizens, and government employees.',
  },
  {
    title: 'Unified Schemes Hub',
    detail: 'Search central, state, and district welfare programs with clear eligibility.',
  },
  {
    title: 'Tracked Grievances',
    detail: 'Submit department tickets, view officer remarks, and track resolution.',
  },
  {
    title: 'Inclusive By Design',
    detail: 'Persistent high-contrast, large-text, color-friendly, and caption controls.',
  },
];

const HELPLINES = [
  { label: 'National Emergency', number: '112' },
  { label: 'Senior Citizen Helpline', number: '14567' },
  { label: 'Kisan Call Centre', number: '1800-180-1551' },
  { label: 'Cyber Crime Helpline', number: '1930' },
];

export default function LandingPage() {
  const router = useRouter();
  const { preferences } = useAccessibility();
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline' | 'preview'>(
    'checking',
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    const targetApiUrl = CONFIGURED_API_URL || (isLocalHost ? 'http://localhost:4000/api/v1' : '');

    if (!targetApiUrl) {
      setApiStatus('preview');
      return;
    }

    fetch(`${targetApiUrl}/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API error'))))
      .then((data) => {
        if (!active) return;
        const parsed = HealthCheckResponseSchema.safeParse(data);
        setApiStatus(parsed.success ? 'online' : 'offline');
      })
      .catch(() => {
        if (active) setApiStatus('offline');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/schemes?q=${encodeURIComponent(trimmed)}` : '/schemes');
  };

  return (
    <div className="space-y-10">
      <section className="portal-hero-gradient rounded-2xl p-6 sm:p-10 border border-portal-border shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 border border-white/25">
            Unified Public Services Gateway
          </span>
          <span
            aria-live="polite"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-portal-surface text-portal-text border border-portal-border"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                apiStatus === 'online'
                  ? 'bg-emerald-500'
                  : apiStatus === 'preview'
                    ? 'bg-sky-500'
                    : apiStatus === 'checking'
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
              }`}
            />
            {apiStatus === 'online'
              ? 'API Service: Connected'
              : apiStatus === 'preview'
                ? 'Portal Mode: Web Preview'
                : apiStatus === 'checking'
                  ? 'API Service: Checking'
                  : 'API Service: Offline'}
          </span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Public Services, Built Around Every Citizen
          </h1>
          <p className="text-base sm:text-lg opacity-90 mb-6 leading-relaxed">
            Discover central and state welfare schemes, manage category-specific updates, and file
            or track grievances in one mobile-first, accessible portal.
          </p>
        </div>

        {preferences.captions ? (
          <p className="mb-5 text-sm font-semibold underline decoration-2 underline-offset-4">
            [Search for a scheme by keyword or select your citizen category card below]
          </p>
        ) : null}

        <form action="/schemes" method="GET" onSubmit={handleSearch} className="max-w-2xl mb-6">
          <label htmlFor="hero-scheme-search" className="sr-only">
            Search government schemes and services
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="hero-scheme-search"
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scholarships, crop insurance, pension, or services..."
              className="flex-1 px-4 py-3 rounded-xl bg-portal-surface text-portal-text border border-portal-border text-sm sm:text-base placeholder:text-portal-muted"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-portal-primary text-portal-primary-fg hover:bg-portal-primary-hover font-semibold text-sm sm:text-base border border-white/30 transition-colors whitespace-nowrap"
            >
              Search Schemes
            </button>
          </div>
        </form>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/grievances"
            className="px-4 py-2.5 rounded-xl bg-portal-surface text-portal-text font-semibold text-sm border border-portal-border hover:border-portal-primary transition-colors"
          >
            File / Track Grievance
          </Link>
          <Link
            href="/login"
            className="px-4 py-2.5 rounded-xl bg-white/10 text-current font-semibold text-sm border border-white/30 hover:bg-white/20 transition-colors"
          >
            Citizen OTP Sign In
          </Link>
          <Link
            href="/admin"
            className="px-4 py-2.5 rounded-xl bg-white/10 text-current font-semibold text-sm border border-white/30 hover:bg-white/20 transition-colors"
          >
            Officer &amp; Admin Desk
          </Link>
        </div>
      </section>

      <section aria-label="Portal highlights" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PORTAL_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="bg-portal-surface border border-portal-border rounded-xl p-5 shadow-sm"
          >
            <h2 className="font-bold text-sm text-portal-heading mb-1.5">{pillar.title}</h2>
            <p className="text-xs text-portal-muted leading-relaxed">{pillar.detail}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="categories-heading">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <h2 id="categories-heading" className="text-2xl sm:text-3xl font-bold text-portal-heading">
              Citizen Category Dashboards
            </h2>
            <p className="text-sm text-portal-muted mt-1">
              Select your profile group for personalized schemes, notices, and direct services.
            </p>
          </div>
          <Link
            href="/schemes"
            className="text-sm font-semibold text-portal-primary hover:underline"
          >
            View all schemes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CATEGORY_METADATA.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex flex-col justify-between bg-portal-surface border border-portal-border rounded-2xl p-6 shadow-sm hover:border-portal-primary hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-portal-accent text-portal-heading border border-portal-border flex items-center justify-center group-hover:bg-portal-primary group-hover:text-portal-primary-fg transition-colors">
                    <PortalIcon name={category.id} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-portal-primary group-hover:translate-x-0.5 transition-transform">
                    Open Dashboard →
                  </span>
                </div>

                <h3 className="text-xl font-bold text-portal-heading mb-2">{category.label}</h3>
                <p className="text-sm text-portal-muted mb-4 leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2">
                  {category.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-portal-surface-alt text-portal-text border border-portal-border"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                {preferences.captions ? (
                  <p className="mt-3 text-xs font-semibold text-portal-primary">
                    [Navigate to {category.label} services]
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="helplines-heading"
        className="bg-portal-surface border border-portal-border rounded-2xl p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 id="helplines-heading" className="text-lg font-bold text-portal-heading">
              National Citizen Helplines (Reference Directory)
            </h2>
            <p className="text-xs text-portal-muted">
              Quick toll-free public assistance numbers for citizens across India.
            </p>
          </div>
          <Link
            href="/grievances"
            className="text-sm font-semibold text-portal-primary hover:underline"
          >
            Submit an online grievance →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HELPLINES.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-portal-surface-alt border border-portal-border px-4 py-3 flex items-center justify-between gap-2"
            >
              <span className="text-xs font-semibold text-portal-text">{item.label}</span>
              <span className="text-sm font-bold text-portal-heading tabular-nums">
                {item.number}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
