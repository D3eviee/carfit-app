'use client'
import { ProfileCarDeleteModal } from "@/components/modals/user/profile/ProfileCarDeleteModal"
import { useModalStore } from "@/lib/store"

export const ProfileDeleteCarButton = ({ carId }: { carId: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<ProfileCarDeleteModal carId={carId} />)}
      className="block mt-4 w-fit px-3 py-1 mx-auto rounded-2xl text-[#FF453A] text-middle hover:cursor-pointer hover:bg-[#F2F2F7] hover:text-[#EE564B] active:bg-[#F2F2F7] active:scale-105"
    >
      Usuń pojazd
    </button>
  )
}