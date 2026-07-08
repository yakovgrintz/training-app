import styles from './DashboardPlaceholder.styles.module.css';

export const AthleteDashboard = () => {
  return (
    <section className={styles.root} aria-labelledby="athlete-dashboard-title">
      <div className={styles.header}>
        <h2 id="athlete-dashboard-title" className={styles.title}>
          דאשבורד מתאמן
        </h2>
        <p className={styles.subtitle}>תצוגת בסיס לנתוני אימונים, ריצה וסקרים.</p>
      </div>
      <div className={styles.grid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>אימונים השבוע</h3>
          <p className={styles.cardText}>לא נמצאו אימונים בשבוע הזה</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>ריצה אחרונה</h3>
          <p className={styles.cardText}>לא נמצא מקור דופק לאימון הזה</p>
        </article>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>מגמה</h3>
          <p className={styles.cardText}>אין עדיין מספיק נתונים להצגת מגמה</p>
        </article>
      </div>
    </section>
  );
};
