import { Listing } from "@/actions/dashboard/listings/actions"
import { DashboardListingsDetailsViewTags } from "./DashboardListingsDetailsViewTags"

export const DashboardListingsDetailsViewHeader = ({ listing }: { listing: Listing }) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl text-main-black font-semibold leading-7">{listing.title}</h2>
        <p className="text-sm text-main-black font-light">{listing.description}</p>
      </div>
      <DashboardListingsDetailsViewTags listing={listing} />
    </div>
  )
}