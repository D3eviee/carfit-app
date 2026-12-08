'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useModalStore, useToastStore } from "@/lib/store"
import { deleteClientAccount } from "@/actions/client/profile/actions"

export const useDeleteClientAccount = () => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const closeModal = useModalStore((store) => store.closeModal)
  const showToast = useToastStore((store) => store.showToast)

  return useMutation({
    mutationFn: async () => {
      const response = await deleteClientAccount()
      if (!response.success) throw new Error(response.message)
      return response
    },
    onSuccess: (response) => {
      queryClient.clear()
      closeModal()
      router.replace("/")
      router.refresh()
      showToast(response.message, "success")
    },
    onError: (error) => showToast(error.message || "Nie udało się usunąć konta", "error"),
  })
}