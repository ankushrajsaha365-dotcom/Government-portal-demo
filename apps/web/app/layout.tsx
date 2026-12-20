import type { Metadata } from 'next';
import './globals.css';
import { AccessibilityProvider } from '@/components/AccessibilityProvider';
import { AppFooter } from '@/components/AppFooter';
import { AppHeader } from '@/components/AppHeader';

export const metadata: Metadata = {
  title: 'National Citizen Services Portal',
  description:
    'Mobile-first citizen portal for schemes, category dashboards, and grievance tracking.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <AccessibilityProvider>
          <AppHeader />
          <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
            {children}
          </main>
          <AppFooter />
        </AccessibilityProvider>
      </body>
    </html>
  );
}
