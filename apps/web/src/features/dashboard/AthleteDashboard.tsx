import { dashboardCopy } from './Dashboard.copy';
import styles from './DashboardPlaceholder.styles.module.css';

export const AthleteDashboard = () => {
  return (
    <section className={styles.root} aria-labelledby="athlete-dashboard-title">
      <div className={styles.header}>
        <h2 id="athlete-dashboard-title" className={styles.title}>
          {dashboardCopy.athlete.title}
        </h2>
        <p className={styles.subtitle}>{dashboardCopy.athlete.subtitle}</p>
      </div>
      <div className={styles.grid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.weeklyWorkoutsTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.athlete.weeklyWorkoutsEmpty}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.lastRunTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.athlete.missingHeartRate}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.trendTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.athlete.trendEmpty}</p>
        </article>
      </div>
    </section>
  );
};
