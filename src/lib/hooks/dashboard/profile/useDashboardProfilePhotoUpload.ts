'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { uploadNewDashboardProfileImage } from "@/app/dashboard/profile/actions"
import { useToastStore } from "@/lib/store"
import { BUSINESS_PROFILE_QUERY_KEY } from "../useBusinessProfile"

export const useDashboardProfilePhotoUpload = () => {
  const queryClient = useQueryClient()
  const showToast = useToastStore((store) => store.showToast)

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await uploadNewDashboardProfileImage(formData)
      if (!response.success) throw new Error(response.message)
      return response.data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BUSINESS_PROFILE_QUERY_KEY }),
    onError: (error) => showToast(error.message || "Nie udało się przesłać zdjęcia", "error"),
  })
}