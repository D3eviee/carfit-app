'use client'
import { addNewAppointmentManual } from "@/actions/dashboard/calendar/actions"
import { AddNewAppointmentManual } from "@/lib/schema"
import { useActionMutation } from "./useActionMutation"
import { APPOINTMENT_QUERY_KEYS } from "./appointmentQueryKeys"

export const useAddNewAppointmentManually = () =>
  useActionMutation<AddNewAppointmentManual>(addNewAppointmentManual, APPOINTMENT_QUERY_KEYS)