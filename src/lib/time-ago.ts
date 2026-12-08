import { differenceInDays, differenceInHours, differenceInMinutes, differenceInMonths, differenceInSeconds, differenceInYears } from "date-fns"
import { polishPlural as plural } from "@/lib/plural"

// "1 minuta temu", "3 minuty temu", "5 minut temu", "22 minuty temu"
export const timeAgo = (date: Date | string, now = new Date()) => {
  const from = new Date(date)

  const seconds = differenceInSeconds(now, from)
  if (seconds < 60) return `${seconds} ${plural(seconds, "sekunda", "sekundy", "sekund")} temu`

  const minutes = differenceInMinutes(now, from)
  if (minutes < 60) return `${minutes} ${plural(minutes, "minuta", "minuty", "minut")} temu`

  const hours = differenceInHours(now, from)
  if (hours < 24) return `${hours} ${plural(hours, "godzina", "godziny", "godzin")} temu`

  const days = differenceInDays(now, from)
  if (days < 30) return `${days} ${days === 1 ? "dzień" : "dni"} temu`

  const months = differenceInMonths(now, from)
  if (months < 12) return `${months} ${plural(months, "miesiąc", "miesiące", "miesięcy")} temu`

  const years = differenceInYears(now, from)
  return `${years} ${plural(years, "rok", "lata", "lat")} temu`
}