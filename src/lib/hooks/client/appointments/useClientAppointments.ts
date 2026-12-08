import { useQuery } from "@tanstack/react-query"
import { getClientAppointments } from "@/app/user/actions"

export const CLIENT_APPOINTMENTS_QUERY_KEY = ["client-appointments"] as const

const fetchClientAppointments = async () => {
  const response = await getClientAppointments()
  if (!response.success) throw new Error(response.message)
  return response.data
}

export const useClientAppointments = () =>
  useQuery({ queryKey: CLIENT_APPOINTMENTS_QUERY_KEY, queryFn: fetchClientAppointments })

// One appointment from the same cached list – the modal updates after cancel / review
export const useClientAppointment = (appointmentId: string) =>
  useQuery({
    queryKey: CLIENT_APPOINTMENTS_QUERY_KEY,
    queryFn: fetchClientAppointments,
    select: (appointments) => appointments.find((appointment) => appointment.id === appointmentId) ?? null,
  })