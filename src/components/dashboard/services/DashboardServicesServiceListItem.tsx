'use client'
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import { MoreVertical, Pen, TrashIcon } from "lucide-react"
import { useModalStore } from "@/lib/store"
import { ServicesCategory } from "@/lib/types"
import { displayAppointmentTime } from "@/utils"
import { DashboardServicesDeleteServiceModal } from "@/components/modals/dashboard/service/DashboardServicesDeleteServiceModal"
import { BusinessService } from "@/actions/dashboard/services/actions"
import { DashboardServiceEditServiceModal } from "@/components/modals/dashboard/service/DashboardServiceEditServiceModal"

const menuItemClass = "p-2 flex flex-row justify-start items-center gap-2 outline-none hover:bg-[#F2F4F6] data-[highlighted]:bg-[#F2F4F6] hover:cursor-pointer rounded-lg"

export const DashboardServicesServiceListItem = ({ service, categories }: { service: BusinessService; categories: ServicesCategory[] }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <div className="relative w-full flex flex-row inset-shadow-glass-sm border-1 border-[#E6E6E6] rounded-xl overflow-hidden">
      {/* LEFT COLOR DECORATION */}
      <div aria-hidden className="absolute w-2 h-full bg-[#1E6EF3] top-0" />

      <div className="w-full flex flex-col gap-2 justify-between pl-5 pr-2 py-3">
        <div className="flex flex-row justify-between items-center">
          <h4 className="text-main-black font-semibold leading-none">{service.name}</h4>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button type="button" aria-label={`Opcje usługi ${service.name}`} className="hover:bg-[#F2F4F6] p-1 rounded-md hover:cursor-pointer">
                <MoreVertical size={17} color="#999999" aria-hidden />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="bg-[#FFF] flex flex-col p-1 border-[0.5px] border-[#E6E6E6] inset-shadow-glass-sm rounded-xl w-24"
                align="end"
                alignOffset={8}
                sideOffset={3}
              >
                <DropdownMenu.Item
                  className={menuItemClass}
                  onSelect={() => openModal(<DashboardServiceEditServiceModal categories={categories} service={service} />)}
                >
                  <Pen color="#191919" strokeWidth={1.5} size={14} aria-hidden />
                  <span className="text-main-black text-xs font-normal">Edytuj</span>
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="h-[0.5px] bg-[#D4D4D4] my-1" />
                <DropdownMenu.Item
                  className={menuItemClass}
                  onSelect={() => openModal(<DashboardServicesDeleteServiceModal serviceId={service.id} />)}
                >
                  <TrashIcon color="#FE6265" strokeWidth={1.5} size={14} aria-hidden />
                  <span className="text-[#FE6265] text-xs font-normal">Usuń</span>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>

        <p className="text-sm text-main-black font-light leading-none">{service.description}</p>

        <div className="w-full flex flex-row gap-3 mt-1">
          <p className="text-xs px-2 py-0.5 rounded-lg bg-[#F5F0FF] text-[#6D28D9] border-[0.5px] border-[#E0D4FF]">{displayAppointmentTime(service.duration)}</p>
          <p className="text-xs px-2 py-0.5 rounded-lg bg-[#FAE8FF] text-[#C026D3] border-[0.5px] border-[#F5D0FE]">{service.price} PLN</p>
        </div>
      </div>
    </div>
  )
}