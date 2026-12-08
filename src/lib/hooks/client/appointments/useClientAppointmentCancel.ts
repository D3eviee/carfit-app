'use client'
import { CLIENT_APPOINTMENTS_QUERY_KEY } from "./useClientAppointments"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { deleteAppointment } from "@/actions/client/appointments/actions"

export const useClientAppointmentCancel = () =>
  useActionMutation<string>(deleteAppointment, [CLIENT_APPOINTMENTS_QUERY_KEY])