import { dashboardCopy } from './Dashboard.copy';
import styles from './DashboardPlaceholder.styles.module.css';
import { useCoachDashboard } from './useCoachDashboard';

const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export const CoachDashboard = () => {
  const s = useCoachDashboard();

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
          <p className={styles.metricValue}>{s.linkedAthleteIds.length}</p>
          <p className={styles.cardText}>{s.linkedAthleteIds.length > 0 ? dashboardCopy.coach.summaryAllowed : dashboardCopy.coach.athletesEmpty}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.coach.adherenceTitle}</h3>
          <p className={styles.metricValue}>{formatPercent(s.summary.completionRate)}</p>
          <p className={styles.cardText}>
            {dashboardCopy.metrics.completedWorkouts}: {s.summary.completedWorkouts}/{s.summary.plannedWorkouts}
          </p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.lastRunTitle}</h3>
          <p className={styles.cardText}>
            {s.activeLink?.permissions.viewRawLogs ? dashboardCopy.coach.rawLogsAllowed : dashboardCopy.coach.rawLogsDenied}
          </p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.coach.editPlanTitle}</h3>
          <p className={styles.cardText}>
            {s.activeLink?.permissions.editPlan ? dashboardCopy.coach.editPlanAllowed : dashboardCopy.coach.editPlanDenied}
          </p>
        </article>
      </div>
    </section>
  );
};
