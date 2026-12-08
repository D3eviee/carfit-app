'use client'
import { useBusinessSmallCallendarStore } from "@/lib/store"
import { getWeekDays, toDateKey, toWarsawDateKey } from "@/lib/calendar"
import { useCalendarWeekAppointments } from "@/lib/hooks/dashboard/useCalendarWeekAppointments"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardCalendarEventListItem } from "../DashboardCalendarEventListItem"

export const DashboardCalendarSecondaryAppointmentList = () => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)
  const { data: appointments, status } = useCalendarWeekAppointments(toDateKey(getWeekDays(activeDay)[0]))

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const activeKey = toDateKey(activeDay)
  const dayAppointments = appointments.filter((item) => toWarsawDateKey(item.reservationStart) === activeKey)

  return (
    <div className="h-full w-full px-2 py-3 border-1 border-[#E6E6E6] rounded-3xl overflow-x-hidden">
      <div className="flex flex-col w-full h-full overflow-y-auto overflow-x-hidden min-h-0">
        {dayAppointments.length > 0 ? (
          dayAppointments.map((appointment) => <DashboardCalendarEventListItem key={appointment.appointmentId} appointmentData={appointment} />)
        ) : (
          <p className="h-full flex justify-center items-center text-sm text-main-black font-light">Brak wizyt w tym dniu</p>
        )}
      </div>
    </div>
  )
}