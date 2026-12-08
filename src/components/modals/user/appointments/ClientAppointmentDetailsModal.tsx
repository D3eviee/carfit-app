'use client'

import { useState } from "react"
import { Spinner } from "@/components/spinner"
import { ModalButtonBack } from "@/components/buttons/ModalButtonBack"
import { useClientAppointment } from "@/lib/hooks/client/appointments/useClientAppointments"
import { ClientAppointmentDetailsModalHeader } from "./ClientAppointmentDetailsModalHeader"
import { ClientAppointmentDetailsModalServices } from "./ClientAppointmentDetailsModalServices"
import { ClientAppointmentDetailsModalNotes } from "./ClientAppointmentDetailsModalNotes"
import { ClientAppointmentDetailsModalAddRating } from "./ClientAppointmentDetailsModalAddRating"
import { ClientAppointmentDetailsModalRating } from "./ClientAppointmentDetailsModalRating"
import { ClientAppointmentDetailsModalEditRating } from "./ClientAppointmentDetailsModalEditRating"
import { ClientAppointmentDetailsModalCancelButton } from "./ClientAppointmentDetailsModalCancelButton"

const CONTAINER = "w-full h-full flex flex-col bg-white md:shadow-2xl md:rounded-4xl md:max-w-[85%] md:h-fit lg:max-w-3/4 xl:max-w-1/2"

export const ClientAppointmentDetailsModal = ({ appointmentId }: { appointmentId: string }) => {
  const { data: appointment, status: queryStatus } = useClientAppointment(appointmentId)
  const [isEditing, setIsEditing] = useState(false) // local → resets when the modal closes

  if (!appointment) {
    return (
      <div className={CONTAINER}>
        <div className="w-full px-10 py-6">
          <ModalButtonBack />
        </div>
        <div className="flex justify-center py-10">
          {queryStatus === "pending" ? <Spinner color="#000" /> : <p className="text-sm text-main-black font-light">Nie znaleziono wizyty</p>}
        </div>
      </div>
    )
  }

  const { id, business, duration, reservationStart, services, status, clientMessage, Review: review } = appointment
  const location = [business.street, business.district, business.town].filter(Boolean).join(", ")
  const canCancel = status === "reserved" && new Date(reservationStart) > new Date()

  return (
    <div className={CONTAINER}>
      <div className="w-full px-10 py-6">
        <ModalButtonBack />
      </div>

      <div className="w-full h-full flex flex-col py-6 px-10 gap-6">
        <ClientAppointmentDetailsModalHeader
          duration={duration}
          reservationStart={reservationStart}
          status={status}
          businessName={business.name}
          businessLocation={location}
        />

        <div className="w-full h-full flex flex-col gap-6 md:flex-row">
          <ClientAppointmentDetailsModalServices services={services.map((s) => s.service)} />
          <ClientAppointmentDetailsModalNotes clientMessage={clientMessage} />
        </div>

        {status === "finished" && !review && <ClientAppointmentDetailsModalAddRating appointmentId={id} />}
        {review && !isEditing && <ClientAppointmentDetailsModalRating review={review} onEdit={() => setIsEditing(true)} />}
        {review && isEditing && (
          <ClientAppointmentDetailsModalEditRating appointmentId={id} review={review} onDone={() => setIsEditing(false)} />
        )}
      </div>

      {canCancel && <ClientAppointmentDetailsModalCancelButton appointmentId={id} />}
    </div>
  )
}