export type CareerStart = Readonly<{
  year: number
  month: number
}>

// Month is one-based. Use UTC and month precision because the exact day
// of the career start is not recorded.
export function getYearsOfExperience(
  start: CareerStart,
  now: Date = new Date(),
): number {
  const years = now.getUTCFullYear() - start.year
  const anniversaryPending = now.getUTCMonth() + 1 < start.month

  return Math.max(0, years - Number(anniversaryPending))
}
