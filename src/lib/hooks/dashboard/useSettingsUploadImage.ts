'use client'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useToastStore } from "@/lib/store"
import { SETTINGS_GALLERY_QUERY_KEY } from "./useSettingsBusinessImages"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"

export const useSettingsUploadImage = () => {
  const queryClient = useQueryClient()
  const showToast = useToastStore((store) => store.showToast)

  return useMutation({
    mutationFn: async (file: File) => {
      const form = new FormData()
      form.append("image", file)

      const response = await fetch("/api/uploadGalleryImage", { method: "POST", body: form })
      if (!response.ok) {
        const body = await response.json().catch(() => null)
        throw new Error(body?.message ?? "Nie udało się dodać zdjęcia")
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SETTINGS_GALLERY_QUERY_KEY })
      queryClient.invalidateQueries({ queryKey: SETTINGS_VISIBILITY_QUERY_KEY })
      showToast("Dodano zdjęcie", "success")
    },
    onError: (error) => showToast(error.message, "error"),
  })
}