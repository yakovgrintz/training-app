import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { dashboardCopy } from '../features/dashboard/Dashboard.copy';
import './globals.css';

export const metadata: Metadata = {
  title: dashboardCopy.metadata.title,
  description: dashboardCopy.metadata.description,
};

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
