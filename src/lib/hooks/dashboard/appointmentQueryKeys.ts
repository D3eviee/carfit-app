import type { QueryKey } from "@tanstack/react-query"
import { CALENDAR_WEEK_QUERY_KEY } from "./useCalendarWeekAppointments"
import { CALENDAR_DAY_QUERY_KEY } from "./useCalendarDayReservations"
import { APPOINTMENTS_TABLE_QUERY_KEY } from "./useTableAppointments"

// Everything that shows visits – refreshed after adding or cancelling one
export const APPOINTMENT_QUERY_KEYS: QueryKey[] = [
  [CALENDAR_WEEK_QUERY_KEY],
  [CALENDAR_DAY_QUERY_KEY],
  APPOINTMENTS_TABLE_QUERY_KEY,
  ["dashboard-today-appointments"],
  ["dashboard-visit-chart"],
]