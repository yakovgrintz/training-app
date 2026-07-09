'use client';

import styles from './LoginScreen.styles.module.css';
import { authCopy } from './Auth.copy';
import { useLoginScreen } from './useLoginScreen';

export const LoginScreen = () => {
  const s = useLoginScreen();

  return (
    <main className={styles.root}>
      <section className={styles.panel} aria-labelledby="login-title">
        <h1 id="login-title" className={styles.title}>
          {authCopy.loginTitle}
        </h1>
        <p className={styles.subtitle}>{authCopy.loginSubtitle}</p>
        <form className={styles.form} onSubmit={s.submit}>
          <label className={styles.field}>
            {authCopy.emailLabel}
            <input className={styles.input} type="email" value={s.email} onChange={(event) => s.setEmail(event.target.value)} required />
          </label>
          <label className={styles.field}>
            {authCopy.passwordLabel}
            <input
              className={styles.input}
              type="password"
              value={s.password}
              onChange={(event) => s.setPassword(event.target.value)}
              required
            />
          </label>
          {s.errorHe ? <p className={styles.error}>{s.errorHe}</p> : null}
          {s.messageHe ? <p className={styles.message}>{s.messageHe}</p> : null}
          <button className={styles.button} type="submit" disabled={s.isLoading}>
            {s.isLoading ? authCopy.submittingLabel : authCopy.submitLabel}
          </button>
          <button className={styles.secondaryButton} type="button" disabled={s.isResetLoading || s.email.trim().length === 0} onClick={s.resetPassword}>
            {s.isResetLoading ? authCopy.resetPasswordSubmittingLabel : authCopy.resetPasswordLabel}
          </button>
        </form>
      </section>
    </main>
  );
};
