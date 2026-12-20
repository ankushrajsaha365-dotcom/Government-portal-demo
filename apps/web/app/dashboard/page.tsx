import Link from 'next/link';
import { CATEGORY_METADATA } from '@gov-portal/shared';
import { PortalIcon } from '@/components/PortalIcon';

export default function DashboardIndexPage() {
  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-portal-muted flex items-center gap-2">
        <Link href="/" className="text-portal-primary hover:underline font-semibold">
          Portal Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-portal-text font-semibold">Dashboards</span>
      </nav>

      <section className="bg-portal-surface border border-portal-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-bold text-portal-heading mb-2">
          Select a Citizen Dashboard
        </h1>
        <p className="text-sm text-portal-muted mb-6">
          Choose your citizen category to view relevant services, schemes, and notices.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CATEGORY_METADATA.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex items-start gap-4 p-5 rounded-xl bg-portal-surface-alt border border-portal-border hover:border-portal-primary transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-portal-accent text-portal-heading border border-portal-border flex items-center justify-center shrink-0">
                <PortalIcon name={category.id} className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-portal-heading group-hover:underline">
                  {category.label}
                </h2>
                <p className="text-xs text-portal-muted mt-1">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
