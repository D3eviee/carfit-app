'use client'
import { Spinner } from "@/components/spinner"
import { Error as ErrorState } from "@/components/error"
import { useClientAppointments } from "@/lib/hooks/client/appointments/useClientAppointments"
import { ClientAppointmentListItem } from "./ClientAppointmentListItem"

export const ClientAppointmentList = () => {
  const { data: appointments, status } = useClientAppointments()

  if (status === "pending") return <Spinner color="#000" />
  if (status === "error") return <ErrorState />

  if (appointments.length === 0) {
    return <p className="w-full flex items-center justify-center text-main-black font-normal">Brak wizyt</p>
  }

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {appointments.map((appointment) => (
        <ClientAppointmentListItem key={appointment.id} details={appointment} />
      ))}
    </div>
  )
}