'use client'
import { MoreVertical, Pen, TrashIcon } from "lucide-react"
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import { ServicesCategory } from "@/lib/types"
import { useModalStore } from "@/lib/store"
import { DashboardServicesDeleteCategoryModal } from "@/components/modals/dashboard/service/DashboardServicesDeleteCategoryModal"
import { DashboardServiecsEditCategoryModal } from "@/components/modals/dashboard/service/DashboardServiceEditCategoryModal"

const menuItemClass = "p-2 flex flex-row justify-start items-center gap-2 outline-none hover:bg-[#F2F4F6] data-[highlighted]:bg-[#F2F4F6] hover:cursor-pointer rounded-lg"

export const DashboardServicesCategoryMenuItem = ({ category }: { category: ServicesCategory }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <div className="w-full flex flex-row justify-between items-center p-2 rounded-xl border-1 border-[#E6E6E6]">
      <p className="text-main-black text-sm leading-none">{category.name}</p>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            aria-label={`Opcje kategorii ${category.name}`}
            className="hover:bg-[#F2F4F6] active:scale-90 p-1 rounded-md hover:cursor-pointer"
          >
            <MoreVertical color="#999999" size={15} aria-hidden />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className="bg-[#FFF] backdrop-blur-xl flex flex-col p-1 border-[0.5px] border-[#E6E6E6] inset-shadow-glass-sm rounded-xl w-24"
            align="end"
            alignOffset={8}
            sideOffset={3}
          >
            <DropdownMenu.Item
              className={menuItemClass}
              onSelect={() => openModal(<DashboardServiecsEditCategoryModal categoryId={category.id} categoryName={category.name} />)}
            >
              <Pen color="#191919" strokeWidth={1.5} size={14} aria-hidden />
              <span className="text-main-black text-xs font-normal">Edytuj</span>
            </DropdownMenu.Item>
            <DropdownMenu.Separator className="h-[0.5px] bg-[#D4D4D4] my-1" />
            <DropdownMenu.Item
              className={menuItemClass}
              onSelect={() => openModal(<DashboardServicesDeleteCategoryModal categoryId={category.id} />)}
            >
              <TrashIcon color="#FE6265" strokeWidth={1.5} size={15} aria-hidden />
              <span className="text-[#FE6265] text-xs font-normal">Usuń</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}