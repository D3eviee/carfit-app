'use client'
import { getClientAnnouncement } from "@/actions/client/announcments/actions"
import { useQuery } from "@tanstack/react-query"

export const CLIENT_ANNOUNCEMENT_QUERY_KEY = ["client-announcement"] as const

export const useClientAnnouncement = (announcementId: string) => {
  return useQuery({
    queryKey: [...CLIENT_ANNOUNCEMENT_QUERY_KEY, announcementId],
    queryFn: async () => {
      const response = await getClientAnnouncement(announcementId)
      if (!response.success) throw new Error(response.message)
      return response.data
    },
    staleTime: 1000 * 60 * 10,
    refetchInterval: 1000 * 60 * 10,
  })
}