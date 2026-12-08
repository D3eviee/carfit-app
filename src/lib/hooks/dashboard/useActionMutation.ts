'use client'
import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query"
import { useModalStore, useToastStore } from "@/lib/store"

type ActionResult = { success: boolean; message: string }

type ActionMutationOptions = {
  closeModal?: boolean // default true
  onSuccess?: () => void
}

/**
 * Runs a server action that returns { success, message }.
 * Failure → red toast, modal stays open.
 * Success → green toast, refreshes the given queries, closes the modal (unless closeModal: false).
 */
export const useActionMutation = <TInput>(
  action: (input: TInput) => Promise<ActionResult>,
  invalidateKeys: QueryKey[],
  options: ActionMutationOptions = {}
) => {
  const queryClient = useQueryClient()
  const showToast = useToastStore((store) => store.showToast)
  const closeModal = useModalStore((store) => store.closeModal)

  return useMutation({
    mutationFn: async (input: TInput) => {
      const response = await action(input)
      if (!response.success) throw new Error(response.message)
      return response
    },
    onSuccess: (response) => {
      invalidateKeys.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }))
      showToast(response.message, "success")
      if (options.closeModal !== false) closeModal()
      options.onSuccess?.()
    },
    onError: (error) => showToast(error.message || "Nie udało się zapisać zmian", "error"),
  })
}