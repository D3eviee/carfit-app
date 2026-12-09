import { DashboardListingsDetailsViewDeleteButton } from "./DashboardListingsDetailsViewDeleteButton"
import { DashboardListingsDetailsViewEditButton } from "./DashboardListingsDetailsViewEditButton"
import { Listing } from "@/actions/dashboard/listings/actions"

export const DashboardListingsDetailsViewOffer = ({ listing }: { listing: Listing }) => {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg text-main-black font-semibold px-2">Twoja oferta</h3>
      <div className="flex flex-col gap-4 bg-main-gray p-4 rounded-xl border-[0.5px] border-[#F2F2F7] inset-shadow-glass-sm">
        <p className="text-middle text-main-black font-light whitespace-pre-line">{listing.offerDescription}</p>
        <div className="flex flex-row gap-4">
          <DashboardListingsDetailsViewEditButton />
          <DashboardListingsDetailsViewDeleteButton offerId={listing.offerId} />
        </div>
      </div>
    </div>
  )
}