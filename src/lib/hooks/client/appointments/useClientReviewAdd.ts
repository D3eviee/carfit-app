'use client'
import { ClientReviewInput } from "@/lib/schema"
import { CLIENT_APPOINTMENTS_QUERY_KEY } from "./useClientAppointments"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { addClientReview } from "@/actions/client/appointments/actions"

export const useClientReviewAdd = () =>
  useActionMutation<ClientReviewInput>(addClientReview, [CLIENT_APPOINTMENTS_QUERY_KEY], { closeModal: false })