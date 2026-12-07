'use client'
import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query"
import { useModalStore, useToastStore } from "@/lib/store"

type ActionResult = { success: boolean; message: string }

export const useSettingsMutation = <TInput>(
    action: (input: TInput) => Promise<ActionResult>,
    invalidateKeys: QueryKey[]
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
            closeModal()
        },
        onError: (error) => showToast(error.message || "Nie udało się zapisać zmian", "error"),
    })
}