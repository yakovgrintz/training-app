'use client';

import { sharingCopy } from './Sharing.copy';
import styles from './SharingScreen.styles.module.css';
import { useSharingScreen } from './useSharingScreen';

const statusText = {
  active: sharingCopy.activeStatus,
  pending: sharingCopy.pendingStatus,
  revoked: sharingCopy.revokedStatus,
} as const;

export const SharingScreen = () => {
  const s = useSharingScreen();

  return (
    <section className={styles.root} aria-labelledby="sharing-title">
      <div className={styles.header}>
        <h2 id="sharing-title" className={styles.title}>
          {sharingCopy.title}
        </h2>
        <p className={styles.subtitle}>{sharingCopy.subtitle}</p>
      </div>
      <div className={styles.panel}>
        <label className={styles.field}>
          {sharingCopy.coachEmailLabel}
          <input className={styles.input} type="email" value={s.coachEmail} onChange={(event) => s.setCoachEmail(event.target.value)} />
        </label>
        <div className={styles.actions}>
          <button className={styles.button} type="button" onClick={s.invite}>
            {sharingCopy.inviteButton}
          </button>
          <button className={styles.secondaryButton} type="button" onClick={s.approve}>
            {sharingCopy.approveButton}
          </button>
          <button className={styles.dangerButton} type="button" onClick={s.revoke}>
            {sharingCopy.revokeButton}
          </button>
        </div>
        <p className={styles.meta}>
          {sharingCopy.statusLabel}: {statusText[s.link.status]}
        </p>
        <div className={styles.permissions}>
          <label className={styles.toggle}>
            <input checked={s.link.permissions.viewDashboard} type="checkbox" onChange={() => s.togglePermission('viewDashboard')} />
            {sharingCopy.permissions.viewDashboard}
          </label>
          <label className={styles.toggle}>
            <input checked={s.link.permissions.viewRawLogs} type="checkbox" onChange={() => s.togglePermission('viewRawLogs')} />
            {sharingCopy.permissions.viewRawLogs}
          </label>
          <label className={styles.toggle}>
            <input checked={s.link.permissions.editPlan} type="checkbox" onChange={() => s.togglePermission('editPlan')} />
            {sharingCopy.permissions.editPlan}
          </label>
        </div>
        <p className={styles.notice}>{sharingCopy.permissionNotice}</p>
        <p className={styles.meta}>
          {sharingCopy.auditLabel}: {s.link.updatedAt}
        </p>
      </div>
    </section>
  );
};
