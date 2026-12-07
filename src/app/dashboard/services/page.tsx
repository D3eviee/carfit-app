'use client'
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardServicesCategoryMenu } from "@/components/dashboard/services/DashboardServicesCategoryMenu"
import { DashboardServicesServiceMenu } from "@/components/dashboard/services/DashboardServicesServiceMenu"
import { useBusinessServices } from "@/lib/hooks/useBusinessServices"

export default function ServicesPage() {
  const { data: services, status } = useBusinessServices()

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const categories = services.map(({ id, name }) => ({ id, name }))

  return (
    <div className="h-full w-full flex flex-col gap-5 overflow-hidden">
      <DashboardPageHeader title="Usługi" subtitle="Dodawaj, zmieniaj i usuwaj dane o oferowanych przez Twój serwis usługach." />

      {/* SERVICES AND CATEGORIES SECTION */}
      <div className="flex flex-col gap-4 md:flex-row h-full overflow-hidden">
        <DashboardServicesCategoryMenu categories={categories} />
        <DashboardServicesServiceMenu servicesData={services} categories={categories} />
      </div>
    </div>
  )
}