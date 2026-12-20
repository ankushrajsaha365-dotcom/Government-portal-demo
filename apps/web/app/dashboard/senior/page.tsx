import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function SeniorDashboardPage() {
  return (
    <RoutePlaceholder
      title="Senior Citizens Dashboard"
      subtitle="Pensions, healthcare coverage, travel concessions, and dedicated support helplines."
      badgeLabel="Category Dashboard"
      iconName="senior"
      captionHint="Pension tracking, health benefits, and senior helpline contacts"
      plannedItems={[
        'Old-age pension disbursement and status updates',
        'Senior healthcare coverage and wellness camp schedules',
        'Rail and public transit travel concession passes',
        'Toll-free eldercare and emergency helpline directory',
      ]}
    />
  );
}
