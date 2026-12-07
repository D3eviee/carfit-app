'use client'
import { getAppointmentsTableData } from "@/actions/dashboard/appointments/actions"
import { useQuery } from "@tanstack/react-query"

export const APPOINTMENTS_TABLE_QUERY_KEY = ["appointments-table"] as const

export const useTableAppointments = () => {
  return useQuery({
    queryKey: APPOINTMENTS_TABLE_QUERY_KEY,
    queryFn: async () => {
      const response = await getAppointmentsTableData()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}