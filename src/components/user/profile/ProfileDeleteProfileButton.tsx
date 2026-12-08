'use client'
import { ProfileAccountDeleteModal } from "@/components/modals/user/profile/ProfileAccountDeleteModal"
import { useModalStore } from "@/lib/store"

export const ProfileDeleteProfileButton = () => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<ProfileAccountDeleteModal />)}
      className="block mt-4 w-fit px-3 py-1 mx-auto rounded-2xl text-[#FF453A] text-middle hover:cursor-pointer hover:bg-[#F2F2F7] active:scale-105"
    >
      Usuń konto
    </button>
  )
}