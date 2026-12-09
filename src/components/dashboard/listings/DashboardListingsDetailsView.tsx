'use client'
import { useActiveListingStore } from "@/lib/store"
import type { Listing } from "@/actions/dashboard/listings/actions"
import { DashboardListingsDetailsViewHeader } from "./DashboardListingsDetailsViewHeader"
import { DashboardListingsDetailsViewOffer } from "./DashboardListingsDetailsViewOffer"
import { DashboardListingsForm } from "./DashboardListingsForm"
import { useOfferAdd } from "@/lib/hooks/dashboard/listings/useOfferAdd"
import { useOfferEdit } from "@/lib/hooks/dashboard/listings/useOfferEdit"

const NewOfferForm = ({ announcementId }: { announcementId: string }) => {
  const { mutate: addOffer, isPending } = useOfferAdd(announcementId)
  return (
    <DashboardListingsForm
      defaultValue=""
      submitLabel="Wyślij"
      isPending={isPending}
      onSubmit={(data) => addOffer({ offer: data.offer ?? "" })} // zod already checked it's not empty
    />
  )
}

const EditOfferForm = ({ offerId, offerDescription }: { offerId: string; offerDescription: string }) => {
  const { mutate: saveOffer, isPending } = useOfferEdit(offerId)
  return (
    <DashboardListingsForm
      defaultValue={offerDescription}
      submitLabel="Zapisz"
      isPending={isPending}
      onSubmit={(data) => saveOffer({ offer: data.offer ?? "" })}
    />
  )
}

export const DashboardListingsDetailsView = ({ listing }: { listing: Listing | null }) => {
  const isEditing = useActiveListingStore((store) => store.isEditing)

  return (
    <div className="flex flex-col w-1/3 h-full border-[0.5px] border-[#D4D4D4] rounded-2xl p-6 justify-between">
      {!listing ? (
        <p className="h-full flex justify-center items-center text-sm font-light text-main-black">
          Wybierz ogłoszenie aby zaoferować swoje usługi
        </p>
      ) : (
        <div className="h-full flex flex-col justify-between">
          <DashboardListingsDetailsViewHeader listing={listing} />

          {/* key: a different listing always gets a fresh form */}
          {listing.offerId && isEditing ? (
            <EditOfferForm key={listing.id} offerId={listing.offerId} offerDescription={listing.offerDescription ?? ""} />
          ) : listing.offerId ? (
            <DashboardListingsDetailsViewOffer listing={listing} />
          ) : (
            <NewOfferForm key={listing.id} announcementId={listing.id} />
          )}
        </div>
      )}
    </div>
  )
}