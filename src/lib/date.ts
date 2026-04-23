const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function todayIsoDate(now: Date = new Date()): string {
  return toIsoDate(now);
}

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && toIsoDate(date) === value;
}

export function startOfWeekIso(inputIsoDate: string): string {
  const base = new Date(`${inputIsoDate}T00:00:00`);
  const normalizedDay = (base.getDay() + 6) % 7;
  base.setDate(base.getDate() - normalizedDay);
  return toIsoDate(base);
}

export function addDaysIso(inputIsoDate: string, days: number): string {
  const base = new Date(`${inputIsoDate}T00:00:00`);
  base.setDate(base.getDate() + days);
  return toIsoDate(base);
}
