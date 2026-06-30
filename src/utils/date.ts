const DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const getTodayDate = (): string => DATE_FORMATTER.format(new Date());

export const toDateKey = (date: Date): string => DATE_FORMATTER.format(date);

export const isWithinDays = (dateKey: string, days: number, now = new Date()): boolean => {
  const date = new Date(`${dateKey}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - days + 1);

  return date >= start;
};
