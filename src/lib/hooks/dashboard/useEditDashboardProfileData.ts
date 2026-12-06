'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useModalStore, useToastStore } from "@/lib/store";
import { DashboardProfileEditPersonalData } from "@/lib/schema";
import { BUSINESS_PROFILE_QUERY_KEY } from "./useBusinessProfile"
import { updateDashboardProfileData } from "@/actions/dashboard/profile/actions";

export const useEditDashboardProfileData = () => {
  const queryClient = useQueryClient();
  const showToast = useToastStore(store => store.showToast);
  const closeModal = useModalStore(store => store.closeModal);

  return useMutation({
    mutationFn: async (data: DashboardProfileEditPersonalData) => {
      const response = await updateDashboardProfileData(data)
      if (!response.success) throw new Error(response.message)
      return response
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: BUSINESS_PROFILE_QUERY_KEY })
      showToast(response.message, "success")
      closeModal()
    },
    onError: (error) => showToast(error.message || "Nie udało się zapisać danych", "error"),
  });
}