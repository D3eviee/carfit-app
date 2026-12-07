'use client'
import { useModalStore } from "@/lib/store"
import { DashboardSettingsGalleryDeleteImageModal } from "@/components/modals/dashboard/settings/DashboardSettingsGalleryDeleteImageModal"

export const DashboardSettingsGalleryGridItemDeleteButton = ({ id }: { id: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      aria-label="Usuń zdjęcie"
      onClick={() => openModal(<DashboardSettingsGalleryDeleteImageModal imageId={id} />)}
      className="bg-main-black text-white py-1.5 rounded-2xl shadow-black border hover:bg-[#333] hover:cursor-pointer"
    >
      Usuń
    </button>
  )
}