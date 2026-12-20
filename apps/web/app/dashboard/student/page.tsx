import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function StudentDashboardPage() {
  return (
    <RoutePlaceholder
      title="Students Dashboard"
      subtitle="Scholarships, examination notices, admissions, certificates, and education loans."
      badgeLabel="Category Dashboard"
      iconName="student"
      captionHint="Student-focused welfare schemes and academic updates"
      plannedItems={[
        'Central and state scholarship directory and deadlines',
        'University admission and examination calendar notices',
        'Academic, caste, and income certificate services',
        'Education loan interest subsidy schemes',
      ]}
    />
  );
}
