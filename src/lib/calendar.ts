import { addDays, eachDayOfInterval, endOfISOWeek, format, startOfISOWeek } from "date-fns"
import { pl } from "date-fns/locale"
import { capitalize } from "@/lib/appointment"

export const WARSAW_TZ = "Europe/Warsaw"

/* ---------- GRID ---------- */
// Rows 06:00 → 21:00; the last row ends at 22:00 (latest closing time)
export const CALENDAR_START_HOUR = 6
export const CALENDAR_END_HOUR = 22
export const HOUR_HEIGHT = 80 // px – same as h-20
export const CALENDAR_HOURS = Array.from({ length: CALENDAR_END_HOUR - CALENDAR_START_HOUR }, (_, i) => CALENDAR_START_HOUR + i)

/* ---------- WARSAW TIME ---------- */
const pad = (n: number) => String(n).padStart(2, "0")

const dateKeyFormat = new Intl.DateTimeFormat("en-CA", { timeZone: WARSAW_TZ, year: "numeric", month: "2-digit", day: "2-digit" })
const timeFormat = new Intl.DateTimeFormat("en-GB", { timeZone: WARSAW_TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })

// Moment → its Warsaw day, "2026-12-07"
export const toWarsawDateKey = (date: Date | string) => dateKeyFormat.format(new Date(date))
export const todayWarsawKey = () => toWarsawDateKey(new Date())

// A day picked in the calendar → "2026-12-07" (no time zone shift)
export const toDateKey = (day: Date) => format(day, "yyyy-MM-dd")

export const addDaysToKey = (key: string, days: number) => {
  const [year, month, day] = key.split("-").map(Number)
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10)
}

// Moment → "09:30" in Warsaw
export const formatWarsawTime = (date: Date | string) => timeFormat.format(new Date(date))

export const formatWarsawRange = (start: Date | string, durationMinutes: number) => {
  const startDate = new Date(start)
  return `${formatWarsawTime(startDate)} - ${formatWarsawTime(new Date(startDate.getTime() + durationMinutes * 60_000))}`
}

const warsawMinutesOfDay = (date: Date) => {
  const [hours, minutes] = formatWarsawTime(date).split(":").map(Number)
  return hours * 60 + minutes
}

const getWarsawOffsetMinutes = (date: Date) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: WARSAW_TZ, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value])
  )
  const wallClockAsUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute)
  return Math.round((wallClockAsUtc - date.getTime()) / 60_000)
}

// "2026-12-07" + "10:00" in Warsaw → the real moment (handles summer/winter time)
export const warsawDateTimeToUtc = (dateKey: string, time: string) => {
  const [year, month, day] = dateKey.split("-").map(Number)
  const [hours, minutes] = time.split(":").map(Number)
  const asIfUtc = Date.UTC(year, month - 1, day, hours, minutes)
  return new Date(asIfUtc - getWarsawOffsetMinutes(new Date(asIfUtc)) * 60_000)
}

const WEEKDAY_NAMES = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"]

// "2026-12-07" → "Poniedziałek" (same names as WorkingDay.dayOfWeek)
export const weekdayNameFromKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number)
  return WEEKDAY_NAMES[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
}

/* ---------- DISPLAY ---------- */
// Where a visit block sits in the hour grid: 15 min = 20px, 2px gap between blocks
export const getBlockPosition = (start: Date | string, durationMinutes: number) => {
  const pxPerMinute = HOUR_HEIGHT / 60
  const minutesFromGridStart = Math.max(warsawMinutesOfDay(new Date(start)) - CALENDAR_START_HOUR * 60, 0)
  return { top: minutesFromGridStart * pxPerMinute + 2, height: durationMinutes * pxPerMinute - 2 }
}

// Monday → Sunday of the week that contains `day`
export const getWeekDays = (day: Date) => eachDayOfInterval({ start: startOfISOWeek(day), end: endOfISOWeek(day) })

// "Gru 29 - Sty 4"
export const formatWeekRange = (weekStart: Date) => {
  const label = (day: Date) => `${capitalize(format(day, "LLL", { locale: pl }))} ${format(day, "d")}`
  return `${label(weekStart)} - ${label(addDays(weekStart, 6))}`
}

export const getStatusColor = (status: string) => (status === "finished" ? "#1E6EF3" : "#35C759")

const isFew = (n: number) => n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)

// "Wymiana oleju" / "… i 1 inna usługa" / "… i 2 inne usługi" / "… i 5 innych usług"
export const getCalendarTitle = (services: { name: string }[]) => {
  if (services.length === 0) return "Wizyta"
  const others = services.length - 1
  if (others === 0) return services[0].name
  const word = others === 1 ? "inna usługa" : isFew(others) ? "inne usługi" : "innych usług"
  return `${services[0].name} i ${others} ${word}`
}

/* ---------- FREE SLOTS (add-visit modal) ---------- */
type Busy = { reservationStart: Date | string; reservationEnd: Date | string }

// Every 15 min from opening; the visit must end by closing, be in the future and not overlap a reservation
export const getFreeSlots = (dateKey: string, hours: { open: string; close: string }, duration: number, busy: Busy[], now = new Date()) => {
  const [openH, openM] = hours.open.split(":").map(Number)
  const [closeH, closeM] = hours.close.split(":").map(Number)
  const closeMinutes = closeH * 60 + closeM
  const slots: string[] = []

  for (let minutes = openH * 60 + openM; minutes + duration <= closeMinutes; minutes += 15) {
    const time = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
    const start = warsawDateTimeToUtc(dateKey, time)
    const end = new Date(start.getTime() + duration * 60_000)
    if (start <= now) continue

    const isTaken = busy.some((item) => start < new Date(item.reservationEnd) && end > new Date(item.reservationStart))
    if (!isTaken) slots.push(time)
  }
  return slots
}