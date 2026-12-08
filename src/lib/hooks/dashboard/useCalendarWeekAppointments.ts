import { getAppointmentsForWeek } from "@/actions/dashboard/calendar/actions"
import { useQuery } from "@tanstack/react-query"

export const CALENDAR_WEEK_QUERY_KEY = "calendar-week"

// weekStartKey = Monday as "yyyy-MM-dd"
export const useCalendarWeekAppointments = (weekStartKey: string) => {
  return useQuery({
    queryKey: [CALENDAR_WEEK_QUERY_KEY, weekStartKey],
    queryFn: async () => {
      const response = await getAppointmentsForWeek(weekStartKey)
      if (!response.success) throw new Error(response.message)
      return response.data
    },
    staleTime: 60_000,
    refetchInterval: 5 * 60_000,
  })
}