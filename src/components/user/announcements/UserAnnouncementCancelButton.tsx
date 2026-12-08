'use client'
import { UserAnnouncementCancelModal } from "@/components/modals/user/announcements/UserAnnouncementCancelModal"
import { useModalStore } from "@/lib/store"

export const UserAnnouncmentCancelButton = ({ announcementId }: { announcementId: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<UserAnnouncementCancelModal announcementId={announcementId} />)}
      className="w-full bg-[#FE6265] text-white font-medium rounded-2xl py-3 h-fit text-center hover:cursor-pointer active:scale-[0.98]"
    >
      Usuń ogłoszenie
    </button>
  )
}