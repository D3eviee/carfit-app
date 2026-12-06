'use client'
import { DashboardProfileSecurityEditModal } from "@/components/modals/dashboard/profile/DashboardProfileSecurityEditModal"
import { useModalStore } from "@/lib/store"
import { DashboardProfileEditButton } from "./DashboardProfileEditButton"

export const DashboardProfileSecurityEditButton = () => {
    const openModal = useModalStore(store => store.openModal)
    const handleOpeningEdit = () => openModal( <DashboardProfileSecurityEditModal/>)

    return ( <DashboardProfileEditButton onClick={handleOpeningEdit}>Zmień hasło</DashboardProfileEditButton> )
}