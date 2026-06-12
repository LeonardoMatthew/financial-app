import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  subDays,
  subMonths,
  eachDayOfInterval,
  isWithinInterval,
  parseISO,
} from 'date-fns';

export function getMonthKey(date: Date): string {
  return format(date, 'yyyy-MM');
}

export function getDaysInMonth(date: Date): number {
  return endOfMonth(date).getDate();
}

export function getDaysRemaining(date: Date): number {
  const now = new Date();
  const end = endOfMonth(date);
  if (now > end) return 0;
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d');
}

export function getLast14Days(): string[] {
  const today = new Date();
  return Array.from({ length: 14 }, (_, i) => {
    const d = subDays(today, 13 - i);
    return format(d, 'yyyy-MM-dd');
  });
}

export function getLast6Months(): string[] {
  const today = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = subMonths(today, 5 - i);
    return format(d, 'yyyy-MM');
  });
}

export function getThisWeekRange(): { start: Date; end: Date } {
  const now = new Date();
  return {
    start: startOfWeek(now, { weekStartsOn: 1 }),
    end: endOfWeek(now, { weekStartsOn: 1 }),
  };
}

export function getLastWeekRange(): { start: Date; end: Date } {
  const now = new Date();
  const lastWeek = subDays(now, 7);
  return {
    start: startOfWeek(lastWeek, { weekStartsOn: 1 }),
    end: endOfWeek(lastWeek, { weekStartsOn: 1 }),
  };
}

export function getCalendarDaysForMonth(date: Date): Date[] {
  return eachDayOfInterval({
    start: startOfMonth(date),
    end: endOfMonth(date),
  });
}

export function isDateInRange(dateStr: string, start: Date, end: Date): boolean {
  const d = parseISO(dateStr);
  return isWithinInterval(d, { start, end });
}
