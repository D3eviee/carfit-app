'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { cancelAppointment } from "@/app/dashboard/actions"
import { useModalStore, useToastStore } from "@/lib/store"
import { APPOINTMENT_QUERY_KEYS } from "./appointmentQueryKeys"

export const useCancelAppointment = (appointmentId: string) => {
  const queryClient = useQueryClient()
  const closeModal = useModalStore((state) => state.closeModal)
  const showToast = useToastStore((state) => state.showToast)

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const response = await cancelAppointment(appointmentId)
      if (!response.success) throw new Error(response.message)
      return response
    },
    onSuccess: (response) => {
      APPOINTMENT_QUERY_KEYS.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }))
      showToast(response.message, "warning")
      closeModal() // cancel confirmation
      closeModal() // details modal underneath
    },
    onError: (error) => showToast(error.message || "Nie udało się anulować wizyty", "error"),
  })

  return { cancelAppointment: mutate, isPending }
}