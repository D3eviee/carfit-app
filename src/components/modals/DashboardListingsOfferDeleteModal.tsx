'use client'
import { useOfferDelete } from "@/lib/hooks/dashboard/listings/useOfferDelete"
import { Spinner } from "../spinner"
import { ExitModalButton } from "./ExitModalButton"

export const DashboardListingsOfferDeleteModal = ({ offerId }: { offerId: string }) => {
  const { mutate: deleteOffer, isPending } = useOfferDelete()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-offer-title"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <h2 id="delete-offer-title" className="text-main-black text-middle leading-none font-semibold">
        Czy na pewno chcesz usunąć ofertę?
      </h2>

      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />

        <button
          type="button"
          onClick={() => deleteOffer(offerId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] text-white rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-xs disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : "Usuń"}
        </button>
      </div>
    </div>
  )
}