'use client'
import { getClientAnnouncements } from "@/actions/client/announcments/actions"
import { useQuery } from "@tanstack/react-query"

export const CLIENT_ANNOUNCEMENTS_QUERY_KEY = ["client-announcements"] as const

export const useClientAnnouncements = () => {
  return useQuery({
    queryKey: CLIENT_ANNOUNCEMENTS_QUERY_KEY,
    queryFn: async () => {
      const response = await getClientAnnouncements()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
  })
}