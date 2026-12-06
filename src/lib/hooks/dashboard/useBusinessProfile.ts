import { useQuery } from "@tanstack/react-query"
import { getBusinessProfile } from "@/actions/dashboard/home/actions"

export const BUSINESS_PROFILE_QUERY_KEY = ["business-profile"] as const

export const useBusinessProfile = () => {
  return useQuery({
    queryKey: BUSINESS_PROFILE_QUERY_KEY,
    queryFn: async () => {
      const response = await getBusinessProfile()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}