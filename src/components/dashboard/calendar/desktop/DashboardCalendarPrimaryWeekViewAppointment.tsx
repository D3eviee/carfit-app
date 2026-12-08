'use client'
import Image from "next/image"
import client_profile_picture from "@/../public/default_user_image.png"
import { useModalStore } from "@/lib/store"
import { formatWarsawRange, getBlockPosition, getCalendarTitle, getStatusColor } from "@/lib/calendar"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { CalendarAppointment } from "@/actions/dashboard/calendar/actions"

export const DashboardCalendarPrimaryWeekViewAppointment = ({ appointment }: { appointment: CalendarAppointment }) => {
  const openModal = useModalStore((store) => store.openModal)
  const { clientImage, clientName, duration, reservationStart, service, status } = appointment

  const title = getCalendarTitle(service)
  const hours = formatWarsawRange(reservationStart, duration)

  return (
    <button
      type="button"
      aria-label={`${title}, ${hours}`}
      onClick={() => openModal(<DashboardAppointmentDetailsModal appointmentData={appointment} />)}
      className="absolute left-1/2 -translate-x-1/2 w-[95%] text-left text-white text-sm rounded-xl hover:cursor-pointer active:scale-[0.98]"
      style={{ ...getBlockPosition(reservationStart, duration), backgroundColor: getStatusColor(status) }}
    >
      {duration <= 30 && (
        <div className="flex flex-row justify-between items-center h-full p-2">
          <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
        </div>
      )}

      {duration > 30 && duration <= 90 && (
        <div className="flex flex-col h-full p-2">
          <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
          <p className="font-normal text-xs text-[#F9F9F9]">{hours}</p>
        </div>
      )}

      {duration > 90 && (
        <div className="flex flex-col justify-between h-full p-2">
          <div className="flex flex-col justify-between">
            <p className="font-medium text-xs text-[#F9F9F9]">{title}</p>
            <p className="font-normal text-xs text-[#F9F9F9]">{hours}</p>
          </div>
          <div className="w-full flex flex-row gap-2 items-center">
            <div className="relative min-w-6 min-h-6 max-w-6 max-h-6 overflow-hidden rounded-full aspect-square">
              <Image src={clientImage || client_profile_picture} alt="" sizes="24px" className="object-cover" fill />
            </div>
            <p className="w-full font-normal text-xs text-[#F9F9F9]">{clientName}</p>
          </div>
        </div>
      )}
    </button>
  )
}