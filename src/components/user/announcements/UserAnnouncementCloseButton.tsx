'use client'
import { UserAnnouncementCloseModal } from "@/components/modals/user/announcements/UserAnnouncementCloseModal"
import { useModalStore } from "@/lib/store"

export const UserAnnouncementCloseButton = ({ announcementId }: { announcementId: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<UserAnnouncementCloseModal announcementId={announcementId} />)}
      className="w-full bg-[#1E6EF3] text-white font-medium rounded-2xl py-3 h-fit text-center hover:cursor-pointer active:scale-[0.98]"
    >
      Zamknij ogłoszenie
    </button>
  )
}