import { useQuery } from "@tanstack/react-query"
import { getBusinessGalleryImages } from "@/actions/dashboard/settings/actions"

export const SETTINGS_GALLERY_QUERY_KEY = ["settings-gallery"] as const

export const useSettingsBusinessGallery = () => {
  return useQuery({
    queryKey: SETTINGS_GALLERY_QUERY_KEY,
    queryFn: async () => {
      const response = await getBusinessGalleryImages()
      if (!response.success) throw new Error(response.message)
      return response.data
    },
  })
}