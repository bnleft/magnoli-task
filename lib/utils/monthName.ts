const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
] as const;

export const getCurrentMonthName = (): string => {
  const now = new Date();
  return MONTH_NAMES[now.getMonth()];
};

export const getPreviousMonthName = (): string => {
  const now = new Date();
  const prevMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
  return MONTH_NAMES[prevMonth];
};

