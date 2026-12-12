/** Today's date as YYYY-MM-DD in the user's local time zone (not UTC). */
export function todayISO(): string {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

/**
 * Adds a number of days to a YYYY-MM-DD date and returns a YYYY-MM-DD date.
 * Works in UTC on purpose, so daylight-saving changes can never shift the result.
 */
export function addDays(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  const result = new Date(Date.UTC(year, month - 1, day + days))
  return result.toISOString().slice(0, 10)
}
