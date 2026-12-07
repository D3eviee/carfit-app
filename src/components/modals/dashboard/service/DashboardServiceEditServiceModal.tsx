'use client'
import { ServicesCategory } from "@/lib/types"
import { useEditService } from "@/lib/hooks/dashboard/useEditService"
import { DashboardServicesForm } from "./DashboardServicesForm";
import { BusinessService } from "@/actions/dashboard/services/actions";

export const DashboardServiceEditServiceModal = ({ categories, service }: { categories: ServicesCategory[]; service: BusinessService }) => {
  const { mutate: saveService, isPending } = useEditService(service.id)

  return (
    <DashboardServicesForm
      ariaLabel="Edytuj usługę"
      categories={categories}
      defaultValues={{
        name: service.name,
        description: service.description ?? "",
        categoryId: service.categoryId,
        price: String(service.price ?? ""),
        duration: service.duration,
      }}
      onSubmit={(data) => saveService(data)}
      isPending={isPending}
      submitLabel="Zapisz"
      submitClassName="bg-[#333] hover:bg-[#222] active:scale-xs transition duration-75"
    />
  )
}