import {
  differenceInCalendarDays,
  differenceInDays,
  isSameDay,
  setYear,
  startOfDay,
} from "date-fns";

export function daysTogether(startDate: string | Date): number {
  return Math.max(0, differenceInCalendarDays(new Date(), startOfDay(new Date(startDate))));
}

export function nextOccurrence(dateInput: string | Date): Date {
  const base = startOfDay(new Date(dateInput));
  const today = startOfDay(new Date());
  let next = setYear(base, today.getFullYear());

  if (next < today) {
    next = setYear(base, today.getFullYear() + 1);
  }

  return next;
}

export function daysUntil(dateInput: string | Date): number {
  return differenceInDays(nextOccurrence(dateInput), startOfDay(new Date()));
}

export function isAnniversaryToday(dateInput: string | Date): boolean {
  const base = new Date(dateInput);
  const today = new Date();
  return today.getMonth() === base.getMonth() && today.getDate() === base.getDate();
}

export function isSameCalendarDay(a: string | Date, b: string | Date = new Date()): boolean {
  return isSameDay(new Date(a), new Date(b));
}

export function formatDisplayDate(dateInput: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateInput));
}
