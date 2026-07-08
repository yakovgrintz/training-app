import React from 'react';
import { useDashboardShell } from './useDashboardShell';
import styles from './DashboardShell.module.css';

export const DashboardShell = () => {
  const s = useDashboardShell();

  return (
    <main className={styles.root} dir="rtl" lang="he">
      <h1>{s.titleHe}</h1>
    </main>
  );
};
