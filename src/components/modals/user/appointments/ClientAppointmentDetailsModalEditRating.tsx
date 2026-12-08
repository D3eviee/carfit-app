'use client'

import { ClientAppointment } from "@/actions/client/appointments/actions"
import { ClientAppointmentReviewForm } from "./ClientAppointmentReviewForm"
import { useClientReviewEdit } from "@/lib/hooks/client/appointments/useClientReviewEdit"

type ClientAppointmentDetailsModalEditRatingProps = {
  appointmentId: string
  review: NonNullable<ClientAppointment["Review"]>
  onDone: () => void
}

export const ClientAppointmentDetailsModalEditRating = ({ appointmentId, review, onDone }: ClientAppointmentDetailsModalEditRatingProps) => {
  const { mutate: editReview, isPending } = useClientReviewEdit(onDone)

  return (
    <ClientAppointmentReviewForm
      sectionTitle="Napisz recenzję"
      submitLabel="Zapisz"
      initialValues={{ rate: review.rate, title: review.title ?? "", comment: review.content ?? "" }}
      isPending={isPending}
      onSubmit={(values) => editReview({ appointmentId, ...values })}
    />
  )
}