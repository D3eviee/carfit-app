'use client'
import { ClientAppointmentListItemStatus } from "@/components/user/appointments/ClientAppointmentListItemStatus"
import { addMinutes, format } from "date-fns"
import { pl } from "date-fns/locale"
import { CalendarDaysIcon, Clock, MapPin } from "lucide-react"

type ClientAppointmentDetailsModalHeader = {
  reservationStart: Date
  duration: number
  businessName: string
  businessLocation: string
  status: string
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const ClientAppointmentDetailsModalHeader = ({ duration, reservationStart, businessName, businessLocation, status }: ClientAppointmentDetailsModalHeader) => {
  const dayOfWeek = capitalize(format(reservationStart, "EEEE", { locale: pl }))
  const shortMonth = capitalize(format(reservationStart, "LLL", { locale: pl }))
  const fullDate = `${dayOfWeek}, ${format(reservationStart, "d")} ${shortMonth} ${format(reservationStart, "y")}`
  const fullTime = `${format(reservationStart, "HH:mm")} - ${format(addMinutes(reservationStart, duration), "HH:mm")}`

  return (
    <div className="w-full flex flex-col gap-6">
      <ClientAppointmentListItemStatus status={status} />
      <h2 className="text-2xl text-main-black font-bold leading-none">{businessName}</h2>
      <div className="flex flex-col gap-3 text-sm text-main-black">
        {/* LOCATION */}
        <div className="w-fit h-fit flex flex-row items-center gap-2 px-2 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] border-[0.5px] border-[#A7F3D0]">
          <MapPin size={18} strokeWidth={2} color="#047857" aria-hidden />
          <p className="text-sm font-medium leading-none">{businessLocation}</p>
        </div>
        {/* DATE */}
        <div className="w-fit h-fit flex flex-row items-center gap-2 px-2 py-1 rounded-lg bg-[#F5F0FF] text-[#6D28D9] border-[0.5px] border-[#E0D4FF]">
          <CalendarDaysIcon size={18} strokeWidth={2} color="#6D28D9" aria-hidden />
          <p className="text-sm font-medium leading-none">{fullDate}</p>
        </div>
        {/* TIME */}
        <div className="w-fit h-fit flex flex-row items-center gap-2 px-2 py-1 rounded-lg bg-[#FAE8FF] text-[#C026D3] border-[0.5px] border-[#F5D0FE]">
          <Clock size={18} strokeWidth={2} color="#C026D3" aria-hidden />
          <p className="text-sm font-medium leading-none">{fullTime}</p>
        </div>
      </div>
    </div>
  )
}