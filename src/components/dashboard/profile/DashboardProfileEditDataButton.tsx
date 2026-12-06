'use client'
import { useModalStore } from "@/lib/store"
import { DashboardProfileDataEditModal } from "@/components/modals/dashboard/profile/DashboardProfileDataEditModal"
import { DashboardProfileEditButton } from "./DashboardProfileEditButton"

type DashboardProfileEditDataButtonProps = {
  owner: string
  email: string
  phone: string
}

export const DashboardProfileEditDataButton = ({ owner, email, phone }: DashboardProfileEditDataButtonProps) => {
    const openModal = useModalStore((store) => store.openModal)
    
    return (
        <DashboardProfileEditButton onClick={() => openModal(<DashboardProfileDataEditModal owner={owner} email={email} phone={phone} />)}>
            Edytuj profil
        </DashboardProfileEditButton>
  )
}