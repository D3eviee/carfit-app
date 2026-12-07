import { getBusinessServices } from "@/actions/dashboard/services/actions"
import { useQuery } from "@tanstack/react-query"

export const SERVICES_QUERY_KEY = ["business-services"] as const

export const useBusinessServices = () => {
  return useQuery({
    queryKey: SERVICES_QUERY_KEY,
    queryFn: async () => {
      const response = await getBusinessServices()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}