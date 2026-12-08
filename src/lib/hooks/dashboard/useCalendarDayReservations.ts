import { getDayReservations } from "@/actions/dashboard/calendar/actions"
import { useQuery } from "@tanstack/react-query"

export const CALENDAR_DAY_QUERY_KEY = "calendar-day-reservations"

export const useCalendarDayReservations = (dateKey: string) => {
  return useQuery({
    queryKey: [CALENDAR_DAY_QUERY_KEY, dateKey],
    queryFn: async () => {
      const response = await getDayReservations(dateKey)
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}