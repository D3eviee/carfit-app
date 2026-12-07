'use client'
import { ServicesCategory } from "@/lib/types"
import { useAddService } from "@/lib/hooks/dashboard/useAddService"
import { DashboardServicesForm } from "./DashboardServicesForm"

export const DashboardServicesAddServiceModal = ({ categories }: { categories: ServicesCategory[] }) => {
  const { mutate: addService, isPending } = useAddService()

  return (
    <DashboardServicesForm
      ariaLabel="Dodaj usługę"
      categories={categories}
      defaultValues={{ name: "", description: "", categoryId: "", price: "", duration: 15 }}
      onSubmit={(data) => addService(data)}
      isPending={isPending}
      submitLabel="Dodaj"
      submitClassName="bg-main-black hover:bg-[#222] active:scale-105"
    />
  )
}