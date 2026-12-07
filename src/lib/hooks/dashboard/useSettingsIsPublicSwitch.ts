'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useToastStore } from "@/lib/store"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"
import { setBusinessPublic } from "@/actions/dashboard/settings/actions"

export const useSettingsIsPublicSwitch = () => {
  const queryClient = useQueryClient()
  const showToast = useToastStore((store) => store.showToast)

  return useMutation({
    mutationFn: async (isPublic: boolean) => {
      const response = await setBusinessPublic(isPublic)
      if (!response.success) throw new Error(response.message)
      return response.isPublic
    },
    onSuccess: (isPublic) => {
      showToast(
        isPublic ? "Serwis został upubliczniony" : "Serwis nie jest publicznie widoczny",
        isPublic ? "success" : "info"
      )
      queryClient.invalidateQueries({ queryKey: SETTINGS_VISIBILITY_QUERY_KEY })
    },
    onError: (error) => showToast(error.message || "Nie udało się zmienić widoczności", "error"),
  })
}