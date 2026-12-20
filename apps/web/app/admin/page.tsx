import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function AdminPage() {
  return (
    <RoutePlaceholder
      title="Officer & Admin Panel"
      subtitle="Publish welfare schemes, manage department records, and resolve citizen grievances."
      badgeLabel="Restricted Portal"
      iconName="admin"
      captionHint="Restricted portal tools for department officers and administrators"
      plannedItems={[
        'Create, publish, and update welfare schemes',
        'Review, assign, and update grievance ticket statuses',
        'Manage central, state, and district department entries',
        'Role-gated access for dept_officer and admin accounts',
      ]}
    />
  );
}
