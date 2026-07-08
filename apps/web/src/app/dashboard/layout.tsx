import type { ReactNode } from 'react';

import { DashboardShell } from '../../features/dashboard/DashboardShell';

type DashboardLayoutProps = {
  children: ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return <DashboardShell>{children}</DashboardShell>;
};

export default DashboardLayout;
