'use client';

import Link from 'next/link';

import styles from './DashboardShell.styles.module.css';
import type { DashboardShellProps } from './DashboardShell.types';
import { useDashboardShell } from './useDashboardShell';

export const DashboardShell = ({ children }: DashboardShellProps) => {
  const s = useDashboardShell();

  if (s.status === 'loading' || s.status === 'unauthenticated') {
    return <main className={styles.status}>טוען...</main>;
  }

  if (s.status === 'configuration_error') {
    return <main className={styles.status}>{s.errorHe}</main>;
  }

  return (
    <main className={styles.root}>
      <aside className={styles.sidebar}>
        <h1 className={styles.brand}>מערכת אימונים</h1>
        <nav className={styles.nav} aria-label="ניווט ראשי">
          <Link className={styles.navLink} href="/dashboard/athlete">
            דאשבורד מתאמן
          </Link>
          <Link className={styles.navLink} href="/dashboard/coach">
            דאשבורד מדא״גית
          </Link>
          <Link className={styles.navLink} href="/dashboard/athlete">
            תכנית אימונים
          </Link>
          <Link className={styles.navLink} href="/dashboard/athlete">
            הרשאות
          </Link>
        </nav>
      </aside>
      <section className={styles.content}>
        <header className={styles.topbar}>
          <p className={styles.userText}>{s.user?.email ?? 'משתמש מחובר'}</p>
          <button className={styles.button} type="button" onClick={s.signOut}>
            יציאה
          </button>
        </header>
        {children}
      </section>
    </main>
  );
};
