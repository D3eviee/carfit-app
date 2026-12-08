import Image from "next/image"
import { format } from "date-fns"
import { pl } from "date-fns/locale"
import { Calendar, Clock3 } from "lucide-react"
import service_image from "@/../public/car_service.jpg"
import { ClientAppointment } from "@/actions/client/appointments/actions"
import { ClientAppointmentListItemStatus } from "./ClientAppointmentListItemStatus"
import { ClientAppointmentDetailsButton } from "./ClientAppointmentDetailsButton"

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const ClientAppointmentListItem = ({ details }: { details: ClientAppointment }) => {
  const { id, business, reservationStart, status } = details

  const dayOfWeek = capitalize(format(reservationStart, "EEEE", { locale: pl }))
  const date = `${format(reservationStart, "d")} ${capitalize(format(reservationStart, "LLLL", { locale: pl }))} ${format(reservationStart, "y")}`
  const hour = format(reservationStart, "HH:mm")

  return (
    <div className="w-full flex flex-col rounded-4xl overflow-clip bg-[#F9F9F9] shadow-sm">
      {/* SERVICE IMAGE */}
      <div className="relative w-full max-h-[210px] overflow-hidden aspect-[16/10]">
        <Image
          src={business.image || service_image}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          alt={business.name}
        />
      </div>

      {/* SERVICE APPOINTMENT DETAILS */}
      <div className="w-full h-auto flex flex-col gap-6 px-4 py-6">
        <div className="flex flex-col gap-4">
          <ClientAppointmentListItemStatus status={status} />
          <h2 className="text-main-black text-lg font-semibold text-pretty leading-4 sm:leading-5">{business.name}</h2>
          <div className="flex flex-col gap-2">
            {/* DATE */}
            <div className="flex flex-row items-center gap-1.5">
              <Calendar size={18} color="#191919" strokeWidth={1.5} aria-hidden />
              <p className="text-[#191919] text-sm">{dayOfWeek}, {date}</p>
            </div>
            {/* TIME */}
            <div className="flex flex-row items-center gap-1.5">
              <Clock3 size={18} color="#191919" strokeWidth={1.5} aria-hidden />
              <p className="text-[#191919] text-sm">{hour}</p>
            </div>
          </div>
        </div>
        <ClientAppointmentDetailsButton appointmentId={id} />
      </div>
    </div>
  )
}