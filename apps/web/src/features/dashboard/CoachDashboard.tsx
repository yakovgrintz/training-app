import { dashboardCopy } from './Dashboard.copy';
import styles from './DashboardPlaceholder.styles.module.css';

export const CoachDashboard = () => {
  return (
    <section className={styles.root} aria-labelledby="coach-dashboard-title">
      <div className={styles.header}>
        <h2 id="coach-dashboard-title" className={styles.title}>
          {dashboardCopy.coach.title}
        </h2>
        <p className={styles.subtitle}>{dashboardCopy.coach.subtitle}</p>
      </div>
      <div className={styles.grid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.coach.athletesTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.coach.athletesEmpty}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.coach.adherenceTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.coach.trendEmpty}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.coach.editPlanTitle}</h3>
          <p className={styles.cardText}>{dashboardCopy.coach.editPlanPlaceholder}</p>
        </article>
      </div>
    </section>
  );
};
