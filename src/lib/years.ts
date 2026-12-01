/** The year shown next to a job ("Aug. 2026 - Present" → 2026, "Jun. 2024 - Aug. 2024" → 2024). */
export function jobYear(dates: string): string {
  const years = dates.match(/\b(19|20)\d{2}\b/g) ?? [];
  if (!years.length) return '';
  return /present|now|current/i.test(dates) ? years[0] : years[years.length - 1];
}
