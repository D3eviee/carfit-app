'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useToastStore } from "@/lib/store"
import { BUSINESS_PROFILE_QUERY_KEY } from "../useBusinessProfile"
import { deleteDashboardProfileImage } from "@/actions/dashboard/profile/actions"

export const useDashboardProfilePhotoDelete = () => {
  const queryClient = useQueryClient()
  const showToast = useToastStore((store) => store.showToast)

  return useMutation({
    mutationFn: async () => {
      const response = await deleteDashboardProfileImage()
      if (!response.success) throw new Error(response.message)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BUSINESS_PROFILE_QUERY_KEY }),
    onError: (error) => showToast(error.message || "Nie udało się usunąć zdjęcia", "error"),
  })
}