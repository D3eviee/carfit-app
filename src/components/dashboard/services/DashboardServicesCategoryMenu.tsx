import { ServicesCategory } from "@/lib/types"
import { DashboardServicesCategoryMenuAddCategoryButton } from "./DashboardServicesCategoryMenuAddCategoryButton"
import { DashboardServicesCategoryMenuItem } from "./DashboardServicesCategoryMenuItem"

export const DashboardServicesCategoryMenu = ({ categories }: { categories: ServicesCategory[] }) => {
  return (
    <div className="h-fit w-full flex flex-col gap-4 p-4 border-1 border-[#E6E6E6] rounded-3xl md:w-1/3 lg:w-[215px]">
      <div className="w-full flex flex-row justify-between items-center">
        <h2 className="text-main-black text-base font-medium lg:text-xl lg:font-normal px-0.5">Kategorie</h2>
        <DashboardServicesCategoryMenuAddCategoryButton />
      </div>

      <div className="flex flex-col gap-2">
        {categories.length > 0 ? (
          categories.map((category) => <DashboardServicesCategoryMenuItem key={category.id} category={category} />)
        ) : (
          <p className="text-sm text-[#8A8A8A] text-center leading-none py-5">Brak kategorii</p>
        )}
      </div>
    </div>
  )
}