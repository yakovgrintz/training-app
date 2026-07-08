'use client';

import styles from './LoginScreen.styles.module.css';
import { useLoginScreen } from './useLoginScreen';

export const LoginScreen = () => {
  const s = useLoginScreen();

  return (
    <main className={styles.root}>
      <section className={styles.panel} aria-labelledby="login-title">
        <h1 id="login-title" className={styles.title}>
          כניסה למערכת
        </h1>
        <p className={styles.subtitle}>התחברות לדאשבורד האימונים למתאמן ולמדא״גית.</p>
        <form className={styles.form} onSubmit={s.submit}>
          <label className={styles.field}>
            אימייל
            <input className={styles.input} type="email" value={s.email} onChange={(event) => s.setEmail(event.target.value)} required />
          </label>
          <label className={styles.field}>
            סיסמה
            <input
              className={styles.input}
              type="password"
              value={s.password}
              onChange={(event) => s.setPassword(event.target.value)}
              required
            />
          </label>
          {s.errorHe ? <p className={styles.error}>{s.errorHe}</p> : null}
          <button className={styles.button} type="submit" disabled={s.isLoading}>
            {s.isLoading ? 'מתחבר...' : 'כניסה'}
          </button>
        </form>
      </section>
    </main>
  );
};
