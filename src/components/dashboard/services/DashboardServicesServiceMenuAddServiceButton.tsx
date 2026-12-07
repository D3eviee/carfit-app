'use client'
import { ServicesCategory } from "@/lib/types"
import { useModalStore } from "@/lib/store"
import { AddButton } from "@/components/buttons/add-button"
import { DashboardServicesAddServiceModal } from "@/components/modals/dashboard/service/DashboardServicesAddServiceModal"

export const DashboardServicesServiceMenuAddServiceButton = ({ categories }: { categories: ServicesCategory[] }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <AddButton type="button" onClick={() => openModal(<DashboardServicesAddServiceModal categories={categories} />)}>
      Dodaj usługę
    </AddButton>
  )
}