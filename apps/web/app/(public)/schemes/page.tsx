import { Suspense } from 'react';
import { SchemesDirectory } from '@/components/SchemesDirectory';

export default function SchemesPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-portal-surface border border-portal-border rounded-2xl p-8 text-sm text-portal-muted">
          Loading schemes directory...
        </div>
      }
    >
      <SchemesDirectory />
    </Suspense>
  );
}
