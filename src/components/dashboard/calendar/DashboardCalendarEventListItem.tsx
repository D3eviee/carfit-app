'use client'
import { useModalStore } from "@/lib/store"
import { formatWarsawRange, getCalendarTitle, getStatusColor } from "@/lib/calendar"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { CalendarAppointment } from "@/actions/dashboard/calendar/actions"

export const DashboardCalendarEventListItem = ({ appointmentData }: { appointmentData: CalendarAppointment }) => {
  const openModal = useModalStore((store) => store.openModal)
  const { status, reservationStart, duration, service } = appointmentData

  return (
    <button
      type="button"
      onClick={() => openModal(<DashboardAppointmentDetailsModal appointmentData={appointmentData} />)}
      className="w-full flex flex-row items-center gap-3 p-2 py-3 rounded-2xl text-left hover:cursor-pointer hover:bg-[#F2F2F7]"
    >
      <span aria-hidden className="w-1.5 h-1.5 shrink-0 rounded-full" style={{ backgroundColor: getStatusColor(status) }} />
      <span className="flex flex-col gap-2">
        <span className="text-middle text-main-black font-medium leading-5">{getCalendarTitle(service)}</span>
        <span className="text-sm text-main-black font-light leading-none">{formatWarsawRange(reservationStart, duration)}</span>
      </span>
    </button>
  )
}