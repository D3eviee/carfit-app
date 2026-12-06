'use client'
import { addMinutes, format } from "date-fns"
import { pl } from "date-fns/locale"
import { CalendarDaysIcon, Clock } from "lucide-react"
import { capitalize, getAppointmentTitle } from "@/lib/appointment"
import { DashboardReservationListItemStatus } from "@/components/dashboard/main/DashboardReservationListItemStatus"

type DashboardAppointmentDetailsModalHeaderProps = {
  reservationStart: Date
  duration: number
  service: { name: string; price: string }[]
  status: string
}

export const DashboardAppointmentDetailsModalHeader = ({
  duration,
  reservationStart,
  service,
  status,
}: DashboardAppointmentDetailsModalHeaderProps) => {
  const dayOfWeek = capitalize(format(reservationStart, "EEEE", { locale: pl }))
  const shortMonth = capitalize(format(reservationStart, "LLL", { locale: pl }))
  const fullDate = `${dayOfWeek}, ${format(reservationStart, "d")} ${shortMonth} ${format(reservationStart, "y")}`

  const appointmentEnd = addMinutes(reservationStart, duration)
  const fullTime = `${format(reservationStart, "HH:mm")} - ${format(appointmentEnd, "HH:mm")}`

  return (
    <div className="w-full flex flex-col gap-6">
      <DashboardReservationListItemStatus status={status} />
      <h2 className="text-2xl text-main-black font-bold leading-none">{getAppointmentTitle(service)}</h2>

      <div className="flex flex-col gap-3 text-sm text-main-black">
        <div className="w-fit h-fit flex flex-row items-center gap-2 px-2 py-1 rounded-lg bg-[#F5F0FF] text-[#6D28D9] border-[0.5px] border-[#E0D4FF]">
          <CalendarDaysIcon size={18} strokeWidth={2} color="#6D28D9" aria-hidden />
          <p className="text-sm font-medium leading-none">{fullDate}</p>
        </div>
        <div className="w-fit h-fit flex flex-row items-center gap-2 px-2 py-1 rounded-lg bg-[#FAE8FF] text-[#C026D3] border-[0.5px] border-[#F5D0FE]">
          <Clock size={18} strokeWidth={2} color="#C026D3" aria-hidden />
          <p className="text-sm font-medium leading-none">{fullTime}</p>
        </div>
      </div>
    </div>
  )
}