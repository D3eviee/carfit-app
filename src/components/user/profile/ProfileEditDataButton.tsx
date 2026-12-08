'use client'
import { useModalStore } from "@/lib/store"
import { ProfileEditButton } from "./ProfileEditButton"
import { ClientProfile } from "@/actions/client/profile/actions"
import { ProfileDataEditModal } from "@/components/modals/user/profile/ProfileDataEditModal"

export const ProfileEditDataButton = ({ userData }: { userData: Pick<ClientProfile, "name" | "phone" | "email"> }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <ProfileEditButton
      onClick={() => openModal(<ProfileDataEditModal name={userData.name} phone={userData.phone} email={userData.email} />)}
    >
      Edytuj profil
    </ProfileEditButton>
  )
}