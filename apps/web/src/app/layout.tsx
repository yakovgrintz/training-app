import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './globals.css';

export const metadata: Metadata = {
  title: 'מערכת אימונים',
  description: 'דאשבורד אימונים בעברית',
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
