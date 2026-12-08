'use client'
import Image from "next/image"
import client_profile_picture from "@/../public/default_user_image.png"
import { useModalStore } from "@/lib/store"
import { formatWarsawRange, getBlockPosition, getCalendarTitle } from "@/lib/calendar"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { CalendarAppointment } from "@/actions/dashboard/calendar/actions"

export const DashboardCalendarMobileDayViewAppointment = ({ appointment }: { appointment: CalendarAppointment }) => {
  const openModal = useModalStore((store) => store.openModal)
  const { reservationStart, duration, service, clientName, clientPhone, clientImage } = appointment

  const position = getBlockPosition(reservationStart, duration)
  const title = getCalendarTitle(service)
  const hours = formatWarsawRange(reservationStart, duration)

  return (
    <button
      type="button"
      onClick={() => openModal(<DashboardAppointmentDetailsModal appointmentData={appointment} />)}
      className="absolute left-1/2 -translate-x-1/2 w-[95%] text-left text-white text-sm bg-[#191919] rounded-xl hover:cursor-pointer hover:bg-[#2B2B2B] active:scale-[0.98]"
      style={position}
    >
      {duration <= 30 && (
        <div className="flex flex-row justify-between items-center px-4 border h-full">
          <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
          <p className="font-normal text-xs text-[#F9F9F9]">{hours}</p>
        </div>
      )}

      {duration > 30 && duration <= 90 && (
        <div className="flex flex-row justify-between h-full p-4">
          <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
          <p className="font-normal text-xs text-[#F9F9F9]">{hours}</p>
        </div>
      )}

      {duration > 90 && (
        <div className="flex flex-col justify-between border-1 h-full p-4">
          <div className="flex flex-row justify-between">
            <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
            <p className="font-normal text-xs text-[#F9F9F9]">{hours}</p>
          </div>
          <div className="flex flex-row gap-2">
            <div className="relative h-8 w-8 overflow-clip rounded-full">
              <Image src={clientImage || client_profile_picture} alt="" sizes="32px" className="object-cover" fill />
            </div>
            <div className="flex flex-col">
              <p className="font-medium text-xs text-[#F9F9F9]">{clientName}</p>
              <p className="font-light text-xs text-[#F9F9F9]">{clientPhone}</p>
            </div>
          </div>
        </div>
      )}
    </button>
  )
}