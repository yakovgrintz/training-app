import styles from './DashboardPlaceholder.styles.module.css';

export const CoachDashboard = () => {
  return (
    <section className={styles.root} aria-labelledby="coach-dashboard-title">
      <div className={styles.header}>
        <h2 id="coach-dashboard-title" className={styles.title}>
          דאשבורד מדא״גית
        </h2>
        <p className={styles.subtitle}>תצוגת בסיס למעקב מתאמנים והרשאות.</p>
      </div>
      <div className={styles.grid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>מתאמנים</h3>
          <p className={styles.cardText}>יוצגו כאן מתאמנים שאישרו גישה.</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>עמידה בתכנית</h3>
          <p className={styles.cardText}>אין עדיין מספיק נתונים להצגת מגמה</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>עריכת תכנית</h3>
          <p className={styles.cardText}>שמירה כגרסה חדשה תתווסף במשימה הבאה.</p>
        </article>
      </div>
    </section>
  );
};
