/** Months are 'YYYY-MM' strings, so results never depend on the server's time zone. */
export type YearMonth = `${number}-${number}`

export function currentMonth(now = new Date()): YearMonth {
  return now.toISOString().slice(0, 7) as YearMonth
}

/** Length of a period, counting both its first and its last month. */
export function getDuration(start: YearMonth, end: YearMonth) {
  const [startYear, startMonth] = start.split('-').map(Number)
  const [endYear, endMonth] = end.split('-').map(Number)
  const total = (endYear - startYear) * 12 + (endMonth - startMonth) + 1

  return { years: Math.floor(total / 12), months: total % 12 }
}

export function formatMonth(month: YearMonth, locale: string) {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
