import { getClientProfileData } from "@/actions/client/profile/actions"
import { useQuery } from "@tanstack/react-query"

export const CLIENT_PROFILE_QUERY_KEY = ["client-profile"] as const

export const useClientProfileData = () => {
  return useQuery({
    queryKey: CLIENT_PROFILE_QUERY_KEY,
    queryFn: async () => {
      const response = await getClientProfileData()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}