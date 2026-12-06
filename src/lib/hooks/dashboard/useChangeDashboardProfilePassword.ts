'use client'
import { useMutation } from "@tanstack/react-query"
import { changeDashboardProfilePassword } from "@/app/dashboard/profile/actions"
import { ChangePasswordInput } from "@/lib/schema"
import { useModalStore, useToastStore } from "@/lib/store"

export const useChangeDashboardProfilePassword = () => {
  const showToast = useToastStore((store) => store.showToast)
  const closeModal = useModalStore((store) => store.closeModal)

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: ChangePasswordInput) => {
      const response = await changeDashboardProfilePassword(data)
      if (!response.success) throw new Error(response.message)
      return response
    },
    onSuccess: (response) => {
      showToast(response.message, "success")
      closeModal()
    },
    onError: (error) => showToast(error.message || "Nie udało się zmienić hasła", "error"),
  })

  return { changePassword: mutate, isLoading: isPending }
}