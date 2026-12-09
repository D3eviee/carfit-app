'use client'
import { useModalStore } from "@/lib/store"
import { DashboardListingsOfferDeleteModal } from "@/components/modals/DashboardListingsOfferDeleteModal"

export const DashboardListingsDetailsViewDeleteButton = ({ offerId }: { offerId: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<DashboardListingsOfferDeleteModal offerId={offerId} />)}
      className="w-full text-center text-middle py-1.5 bg-[#FF453A] text-white rounded-xl hover:cursor-pointer hover:bg-[#333] active:scale-[0.99]"
    >
      Usuń
    </button>
  )
}