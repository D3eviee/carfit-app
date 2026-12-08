"use client"
import { UserAnnouncementAddAnnouncementModal } from "@/components/modals/user/announcements/UserAnnouncementAddAnnouncementModal"
import { useModalStore } from "@/lib/store"
import { AddButton } from "../../buttons/AddButton"

export const UserAnnouncementAddButton = () => {
  const open = useModalStore(store => store.openModal)
  const openModal = () => open(<UserAnnouncementAddAnnouncementModal/>)

  return ( <AddButton onClick={openModal}>Dodaj ogłoszenie</AddButton> )
}
