'use client'
import { Car } from "lucide-react"
import { useModalStore } from "@/lib/store"
import { ClientCar } from "@/actions/client/profile/actions"
import { ProfileCarEditModal } from "@/components/modals/user/profile/ProfileCarEditModal"

export const ProfileCarsItem = ({ car }: { car: ClientCar }) => {
  const openModal = useModalStore((store) => store.openModal)
  const open = () => openModal(<ProfileCarEditModal car={car} />)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Edytuj pojazd ${car.brand} ${car.model} ${car.year}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          open()
        }
      }}
      className="px-4 py-2 flex flex-row border-[0.5px] border-[#D4D4D4] rounded-xl items-center justify-between hover:bg-[#F9FAFC] hover:cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#D4D4D4]"
    >
      <div className="relative w-16 h-16 flex items-center">
        <Car size={42} strokeWidth={1.5} aria-hidden />
      </div>

      <div className="flex flex-col gap-1 items-end">
        <p className="text-main-black text-lg font-medium leading-none">{car.brand} {car.model}</p>
        <p className="text-[#2B2B2B] text-sm leading-none">{car.year}</p>
      </div>
    </div>
  )
}