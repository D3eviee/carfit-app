// Same lists for onboarding and settings, so a 22:00 closing time works everywhere
const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`

const quarterHours = (from: number, to: number) =>
  Array.from({ length: (to - from) / 15 + 1 }, (_, i) => toTime(from + i * 15))

export const OPEN_HOURS = quarterHours(6 * 60, 21 * 60 + 45) // 06:00 – 21:45
export const CLOSE_HOURS = quarterHours(6 * 60 + 15, 22 * 60) // 06:15 – 22:00