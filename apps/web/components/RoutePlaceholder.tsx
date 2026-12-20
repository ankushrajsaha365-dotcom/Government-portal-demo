'use client';

import Link from 'next/link';
import { useAccessibility } from './AccessibilityProvider';
import { PortalIcon, PortalIconName } from './PortalIcon';

interface RoutePlaceholderProps {
  title: string;
  subtitle: string;
  badgeLabel: string;
  iconName: PortalIconName;
  plannedItems: string[];
  captionHint?: string;
}

export function RoutePlaceholder({
  title,
  subtitle,
  badgeLabel,
  iconName,
  plannedItems,
  captionHint,
}: RoutePlaceholderProps) {
  const { preferences } = useAccessibility();

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-portal-muted flex items-center gap-2">
        <Link href="/" className="text-portal-primary hover:underline font-semibold">
          Portal Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-portal-text font-semibold">{title}</span>
      </nav>

      <section className="bg-portal-surface border border-portal-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-portal-accent text-portal-heading border border-portal-border flex items-center justify-center shrink-0">
              <PortalIcon name={iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-portal-accent text-portal-heading border border-portal-border mb-2">
                {badgeLabel}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-portal-heading">{title}</h1>
              <p className="text-sm sm:text-base text-portal-muted mt-1">{subtitle}</p>
            </div>
          </div>

          <Link
            href="/"
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-portal-surface-alt text-portal-text border border-portal-border hover:border-portal-primary transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        {preferences.captions && captionHint ? (
          <p className="mb-6 text-sm font-semibold text-portal-primary">[{captionHint}]</p>
        ) : null}

        <div className="border-t border-portal-border pt-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-portal-heading mb-4">
            Included Services &amp; Workflows
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {plannedItems.map((item, idx) => (
              <div
                key={item}
                className="p-4 rounded-xl bg-portal-surface-alt border border-portal-border flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-portal-primary text-portal-primary-fg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm font-medium text-portal-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
