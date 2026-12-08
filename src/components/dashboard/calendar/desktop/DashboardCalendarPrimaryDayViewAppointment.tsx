'use client'
import Image from "next/image"
import client_profile_picture from "@/../public/default_user_image.png"
import { useModalStore } from "@/lib/store"
import { formatWarsawRange, getBlockPosition, getCalendarTitle, getStatusColor } from "@/lib/calendar"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { CalendarAppointment } from "@/actions/dashboard/calendar/actions"

const ClientBadge = ({ image, name }: { image: string | null; name: string | null }) => (
  <div className="w-full flex flex-row items-center gap-2 justify-end">
    <div className="relative min-w-7 min-h-7 max-w-7 max-h-7 overflow-hidden rounded-full aspect-square">
      <Image src={image || client_profile_picture} alt="" sizes="28px" className="object-cover" fill />
    </div>
    <p className="font-normal text-sm leading-none">{name}</p>
  </div>
)

export const DashboardCalendarPrimaryDayViewAppointment = ({ appointment }: { appointment: CalendarAppointment }) => {
  const openModal = useModalStore((store) => store.openModal)
  const { clientImage, clientName, duration, reservationStart, service, status } = appointment

  const title = getCalendarTitle(service)
  const hours = formatWarsawRange(reservationStart, duration)

  return (
    <button
      type="button"
      onClick={() => openModal(<DashboardAppointmentDetailsModal appointmentData={appointment} />)}
      className="absolute left-1/2 -translate-x-1/2 w-[95%] text-left text-white text-sm rounded-xl hover:cursor-pointer active:scale-[0.98]"
      style={{ ...getBlockPosition(reservationStart, duration), backgroundColor: getStatusColor(status) }}
    >
      {duration <= 30 && (
        <div className="flex flex-row justify-between items-center px-4 h-full text-white text-sm">
          <p className="font-semibold leading-none">{title}</p>
          <p className="font-normal leading-none">{hours}</p>
        </div>
      )}

      {duration > 30 && duration < 60 && (
        <div className="w-full h-full flex flex-row justify-between items-center px-4">
          <div className="w-full flex flex-col gap-1.5 text-sm">
            <p className="font-semibold leading-none">{title}</p>
            <p className="font-normal leading-none">{hours}</p>
          </div>
          <ClientBadge image={clientImage} name={clientName} />
        </div>
      )}

      {duration >= 60 && (
        <div className="w-full flex flex-row justify-between p-4">
          <div className="w-full flex flex-col gap-1.5 text-sm">
            <p className="font-semibold leading-none">{title}</p>
            <p className="font-normal leading-none">{hours}</p>
          </div>
          <ClientBadge image={clientImage} name={clientName} />
        </div>
      )}
    </button>
  )
}