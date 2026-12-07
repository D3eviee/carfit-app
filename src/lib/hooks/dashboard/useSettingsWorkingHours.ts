import { useQuery } from "@tanstack/react-query"
import { getBusinessWorkingHours } from "@/actions/dashboard/settings/actions"

export const SETTINGS_WORKING_HOURS_QUERY_KEY = ["settings-working-hours"] as const

export const useSettingsWorkingHours = () => {
  return useQuery({
    queryKey: SETTINGS_WORKING_HOURS_QUERY_KEY,
    queryFn: async () => {
      const response = await getBusinessWorkingHours()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}