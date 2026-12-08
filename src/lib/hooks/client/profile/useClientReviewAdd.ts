'use client'
import { ClientReviewInput } from "@/lib/schema"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { addClientReview } from "@/actions/client/appointments/actions"

// Moves to the appointments hook once you paste it
const CLIENT_APPOINTMENTS_QUERY_KEY = ["getClientAppointments"] as const

export const useClientReviewAdd = () =>
  useActionMutation<ClientReviewInput>(addClientReview, [CLIENT_APPOINTMENTS_QUERY_KEY])