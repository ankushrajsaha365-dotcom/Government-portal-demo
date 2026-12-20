import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function EmployeeDashboardPage() {
  return (
    <RoutePlaceholder
      title="Government Employees Dashboard"
      subtitle="Payslips, leave balances, service records, transfer orders, and official circulars."
      badgeLabel="Category Dashboard"
      iconName="employee"
      captionHint="Employee self-service links for payslips, leave, and circulars"
      plannedItems={[
        'Monthly payslip and tax deduction statements',
        'Leave balance summary and request tracking',
        'Service book updates and transfer order notices',
        'Official departmental circulars and policy updates',
      ]}
    />
  );
}
