'use client'
import { useQuery } from "@tanstack/react-query"
import { getSettingsBusinessData } from "@/app/dashboard/actions"

export const SETTINGS_BUSINESS_QUERY_KEY = ["settings-business"] as const

export const useSettingsBusinessData = () => {
  return useQuery({
    queryKey: SETTINGS_BUSINESS_QUERY_KEY,
    queryFn: async () => {
      const response = await getSettingsBusinessData()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}