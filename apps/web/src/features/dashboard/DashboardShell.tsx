'use client';

import Link from 'next/link';

import { dashboardCopy } from './Dashboard.copy';
import styles from './DashboardShell.styles.module.css';
import type { DashboardShellProps } from './DashboardShell.types';
import { useDashboardShell } from './useDashboardShell';

export const DashboardShell = ({ children }: DashboardShellProps) => {
  const s = useDashboardShell();

  if (s.status === 'loading' || s.status === 'unauthenticated') {
    return <main className={styles.status}>{dashboardCopy.loading}</main>;
  }

  if (s.status === 'configuration_error') {
    return <main className={styles.status}>{s.errorHe}</main>;
  }

  return (
    <main className={styles.root}>
      <aside className={styles.sidebar}>
        <h1 className={styles.brand}>{dashboardCopy.brand}</h1>
        <nav className={styles.nav} aria-label={dashboardCopy.navAriaLabel}>
          <Link className={styles.navLink} href="/dashboard/athlete">
            {dashboardCopy.nav.athleteDashboard}
          </Link>
          <Link className={styles.navLink} href="/dashboard/coach">
            {dashboardCopy.nav.coachDashboard}
          </Link>
          <Link className={styles.navLink} href="/dashboard/athlete">
            {dashboardCopy.nav.trainingPlan}
          </Link>
          <Link className={styles.navLink} href="/dashboard/plan-editor">
            {dashboardCopy.nav.planEditor}
          </Link>
          <Link className={styles.navLink} href="/dashboard/athlete">
            {dashboardCopy.nav.permissions}
          </Link>
        </nav>
      </aside>
      <section className={styles.content}>
        <header className={styles.topbar}>
          <p className={styles.userText}>{s.user?.email ?? dashboardCopy.fallbackUser}</p>
          <button className={styles.button} type="button" onClick={s.signOut}>
            {dashboardCopy.signOut}
          </button>
        </header>
        {children}
      </section>
    </main>
  );
};
