import { dashboardCopy } from './Dashboard.copy';
import styles from './DashboardPlaceholder.styles.module.css';
import { useAthleteDashboard } from './useAthleteDashboard';

const formatPercent = (value: number) => `${Math.round(value * 100)}%`;
const formatDistance = (meters: number) => `${(meters / 1000).toFixed(1)} ${dashboardCopy.metrics.kilometerUnit}`;
const formatMinutes = (seconds: number) => `${Math.round(seconds / 60)} ${dashboardCopy.metrics.minuteUnit}`;

export const AthleteDashboard = () => {
  const s = useAthleteDashboard();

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
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.adherenceTitle}</h3>
          <p className={styles.metricValue}>{formatPercent(s.summary.completionRate)}</p>
          <p className={styles.cardText}>
            {dashboardCopy.metrics.completedWorkouts}: {s.summary.completedWorkouts}/{s.summary.plannedWorkouts}
          </p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.strengthTitle}</h3>
          <p className={styles.metricValue}>{s.summary.totalStrengthReps}</p>
          <p className={styles.cardText}>
            {dashboardCopy.metrics.bestSet}: {s.summary.bestSetReps}
          </p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.runningTitle}</h3>
          <p className={styles.metricValue}>{formatDistance(s.summary.runningDistanceMeters)}</p>
          <p className={styles.cardText}>{formatMinutes(s.summary.runningDurationSeconds)}</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.metrics.heartRate}</h3>
          <p className={styles.cardText}>
            {s.summary.hasHeartRate ? `${s.summary.latestAvgHeartRateBpm ?? 0} ${dashboardCopy.metrics.beatsPerMinute}` : dashboardCopy.athlete.missingHeartRate}
          </p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>{dashboardCopy.athlete.surveyTitle}</h3>
          <p className={styles.cardText}>
            {dashboardCopy.metrics.averageRpe}: {s.summary.averageRpe ?? dashboardCopy.metrics.noData}
          </p>
          <p className={styles.cardText}>
            {dashboardCopy.metrics.painLogs}: {s.summary.painLogCount}
          </p>
        </article>
      </div>
    </section>
  );
};
