import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function FarmerDashboardPage() {
  return (
    <RoutePlaceholder
      title="Farmers Dashboard"
      subtitle="Agricultural subsidies, crop insurance, mandi market prices, weather alerts, and agri loans."
      badgeLabel="Category Dashboard"
      iconName="farmer"
      captionHint="Agricultural support schemes, crop advisories, and market rates"
      plannedItems={[
        'Seed, fertilizer, and farm equipment subsidy programs',
        'Crop insurance enrollment and claim status lookup',
        'Regional mandi market rates and seasonal advisories',
        'Kisan credit and low-interest agricultural loan schemes',
      ]}
    />
  );
}
