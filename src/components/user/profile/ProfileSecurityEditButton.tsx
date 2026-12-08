'use client'
import { useModalStore } from "@/lib/store"
import { ProfileEditButton } from "./ProfileEditButton"
import { ProfileSecurityEditModal } from "@/components/modals/user/profile/ProfileSecurityEditModal"

export const ProfileSecurityEditButton = () => {
  const openModal = useModalStore((store) => store.openModal)

  return <ProfileEditButton onClick={() => openModal(<ProfileSecurityEditModal />)}>Zmień hasło</ProfileEditButton>
}