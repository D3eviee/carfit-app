'use client'
import { ClientReviewInput } from "@/lib/schema"
import { CLIENT_APPOINTMENTS_QUERY_KEY } from "./useClientAppointments"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { editClientReview } from "@/actions/client/appointments/actions"

export const useClientReviewEdit = (onSuccess?: () => void) =>
  useActionMutation<ClientReviewInput>(editClientReview, [CLIENT_APPOINTMENTS_QUERY_KEY], {
    closeModal: false,
    onSuccess,
  })