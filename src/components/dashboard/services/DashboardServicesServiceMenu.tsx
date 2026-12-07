import { ServicesCategory } from "@/lib/types"
import { DashboardServicesServiceMenuAddServiceButton } from "./DashboardServicesServiceMenuAddServiceButton"
import { BusinessServicesData } from "@/actions/dashboard/services/actions"
import { DashboardServicesServiceList } from "./DashboardServicesServiceList"
import { DashboardServicesServiceListItem } from "./DashboardServicesServiceListItem"

type DashboardServicesServiceMenuProps = {
  servicesData: BusinessServicesData
  categories: ServicesCategory[]
}

export const DashboardServicesServiceMenu = ({ servicesData, categories }: DashboardServicesServiceMenuProps) => {
  return (
    <div className="w-full h-fit max-h-full flex flex-col gap-4 p-4 border-1 border-[#E6E6E6] rounded-3xl xl:w-1/2">
      <div className="w-full flex flex-row justify-between items-center">
        <h2 className="text-main-black text-base font-medium lg:text-xl lg:font-normal px-0.5">Usługi</h2>
        {categories.length > 0 && <DashboardServicesServiceMenuAddServiceButton categories={categories} />}
      </div>

      <div className="h-full flex flex-col gap-8 overflow-auto">
        {servicesData.length > 0 ? (
          servicesData.map((category) => (
            <DashboardServicesServiceList key={category.id} categoryName={category.name}>
              {category.services.length > 0 ? (
                category.services.map((service) => <DashboardServicesServiceListItem key={service.id} service={service} categories={categories} />)
              ) : (
                <p className="text-sm text-main-black text-center">Brak usług w tej kategorii</p>
              )}
            </DashboardServicesServiceList>
          ))
        ) : (
          <p className="text-sm text-[#8A8A8A] text-center leading-none py-5">Brak usług. Stwórz kategorię aby dodawać usługi.</p>
        )}
      </div>
    </div>
  )
}