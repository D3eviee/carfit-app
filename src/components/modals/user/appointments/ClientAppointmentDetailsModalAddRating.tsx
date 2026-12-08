'use client'
import { useClientReviewAdd } from "@/lib/hooks/client/appointments/useClientReviewAdd"
import { ClientAppointmentReviewForm } from "./ClientAppointmentReviewForm"

export const ClientAppointmentDetailsModalAddRating = ({ appointmentId }: { appointmentId: string }) => {
  const { mutate: addReview, isPending } = useClientReviewAdd()

  return (
    <ClientAppointmentReviewForm
      sectionTitle="Napisz recenzję"
      submitLabel="Dodaj"
      isPending={isPending}
      onSubmit={(values) => addReview({ appointmentId, ...values })}
    />
  )
}