'use client'
import { getDataForPublicityCheck } from "@/actions/dashboard/settings/actions"
import { useQuery } from "@tanstack/react-query"

export const SETTINGS_VISIBILITY_QUERY_KEY = ["settings-visibility"] as const

export const useSettingsVisibilityCheck = () => {
  return useQuery({
    queryKey: SETTINGS_VISIBILITY_QUERY_KEY,
    queryFn: async () => {
      const response = await getDataForPublicityCheck()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}