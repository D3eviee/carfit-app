'use client'
import { Plus } from "lucide-react"
import { useModalStore } from "@/lib/store"
import { ProfileAddCarModal } from "../modals/user/profile/ProfileAddCarModal"

export const AddVehicleButton = () => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      aria-label="Dodaj pojazd"
      onClick={() => openModal(<ProfileAddCarModal />)}
      className="w-fit text-center text-sm px-1 py-1 rounded-xl bg-linear-to-b from-[#313131] to-[#141414] shadow-md text-[#F2F2F7] hover:cursor-pointer hover:bg-[#333333]"
    >
      <Plus size={22} strokeWidth={1.5} aria-hidden />
    </button>
  )
}