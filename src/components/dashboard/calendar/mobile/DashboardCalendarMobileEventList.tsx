'use client'
import { useBusinessSmallCallendarStore } from "@/lib/store"
import { getWeekDays, toDateKey, toWarsawDateKey } from "@/lib/calendar"
import { useCalendarWeekAppointments } from "@/lib/hooks/dashboard/useCalendarWeekAppointments"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardCalendarEventListItem } from "../DashboardCalendarEventListItem"

export const DashboardCalendarMobileEventList = () => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)

  // The whole week is fetched once and shared with the day view (same query)
  const { data: appointments, status } = useCalendarWeekAppointments(toDateKey(getWeekDays(activeDay)[0]))

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const activeKey = toDateKey(activeDay)
  const dayAppointments = appointments.filter((item) => toWarsawDateKey(item.reservationStart) === activeKey)

  return (
    <div className="flex flex-col w-full h-full overflow-y-auto overflow-x-hidden min-h-0">
      {dayAppointments.length > 0 ? (
        dayAppointments.map((appointment) => <DashboardCalendarEventListItem key={appointment.appointmentId} appointmentData={appointment} />)
      ) : (
        <p className="py-5 text-sm text-[#333] text-center font-normal">Brak wizyt</p>
      )}
    </div>
  )
}