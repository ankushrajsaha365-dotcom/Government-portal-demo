import { RoutePlaceholder } from '@/components/RoutePlaceholder';

export default function LoginPage() {
  return (
    <RoutePlaceholder
      title="Citizen & Staff Sign In"
      subtitle="Authenticate securely using your mobile number and a 6-digit one-time passcode."
      badgeLabel="OTP Authentication"
      iconName="login"
      captionHint="Sign in with a mobile number and one-time verification code"
      plannedItems={[
        'Mobile number + 6-digit OTP verification flow',
        'Simulated SMS gateway for local demonstration',
        'Citizen category onboarding on initial sign-in',
        'Role-aware access for citizens, officers, and admins',
      ]}
    />
  );
}
