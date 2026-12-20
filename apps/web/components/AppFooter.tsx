import Link from 'next/link';
import { CATEGORY_METADATA } from '@gov-portal/shared';
import { PortalIcon } from './PortalIcon';

export function AppFooter() {
  return (
    <footer className="bg-portal-surface border-t border-portal-border mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-8 h-8 rounded-lg bg-portal-primary text-portal-primary-fg flex items-center justify-center">
              <PortalIcon name="emblem" className="w-5 h-5" />
            </span>
            <span className="font-bold text-portal-heading">Citizen Services Portal</span>
          </div>
          <p className="text-xs text-portal-muted leading-relaxed">
            A single, accessible gateway to public welfare schemes, citizen category dashboards,
            and transparent grievance redressal.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-portal-heading mb-3">
            Citizen Dashboards
          </h2>
          <ul className="space-y-2 text-sm">
            {CATEGORY_METADATA.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  className="text-portal-muted hover:text-portal-primary hover:underline"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-portal-heading mb-3">
            Core Services
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/schemes" className="text-portal-muted hover:text-portal-primary hover:underline">
                Schemes Directory
              </Link>
            </li>
            <li>
              <Link href="/grievances" className="text-portal-muted hover:text-portal-primary hover:underline">
                File &amp; Track Grievance
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-portal-muted hover:text-portal-primary hover:underline">
                Citizen OTP Sign In
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-portal-muted hover:text-portal-primary hover:underline">
                Officer &amp; Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-portal-heading mb-3">
            Compliance &amp; Accessibility
          </h2>
          <ul className="space-y-2 text-xs text-portal-muted">
            <li>WCAG 2.1 AA contrast &amp; keyboard navigation</li>
            <li>High-contrast, large-text &amp; color-friendly modes</li>
            <li>Mock/sample data only — no live ID storage</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-portal-border bg-portal-surface-alt px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-portal-muted">
          <span>National Citizen Services Portal • Demonstration Build</span>
          <span>Accessibility Toolbar Active Across All Pages</span>
        </div>
      </div>
    </footer>
  );
}
