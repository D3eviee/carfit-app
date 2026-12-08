'use client'
import { ClientReviewInput } from "@/lib/schema"
import { useEditReviewStore } from "@/lib/store"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { editClientReview } from "@/actions/client/appointments/actions"

const CLIENT_APPOINTMENTS_QUERY_KEY = ["getClientAppointments"] as const

export const useClientReviewEdit = () => {
  const toggleIsEditing = useEditReviewStore((store) => store.toggleIsEditing)

  return useActionMutation<ClientReviewInput>(editClientReview, [CLIENT_APPOINTMENTS_QUERY_KEY], {
    closeModal: false,
    onSuccess: toggleIsEditing,
  })
}