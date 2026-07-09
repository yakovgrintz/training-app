export const sharingCopy = {
  title: 'שיתוף והרשאות',
  subtitle: 'ניהול קישורי מדא״גית למתאמן. הרשאות דינמיות נשמרות במסמכי Firestore.',
  coachEmailLabel: 'אימייל מדא״גית',
  inviteButton: 'שלח הזמנה',
  approveButton: 'אשר גישה',
  revokeButton: 'בטל גישה',
  statusLabel: 'סטטוס',
  activeStatus: 'פעיל',
  pendingStatus: 'ממתין לאישור',
  revokedStatus: 'מבוטל',
  auditLabel: 'עדכון אחרון',
  permissionNotice: 'רק קישור פעיל עם ההרשאה המתאימה מאפשר גישה לנתוני מתאמן.',
  permissions: {
    viewDashboard: 'צפייה בדאשבורד',
    viewRawLogs: 'צפייה בלוגים גולמיים',
    editPlan: 'עריכת תכנית',
  },
} as const;
