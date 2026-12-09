'use client'
import { Offer } from "@/lib/schema"
import { useActiveListingStore } from "@/lib/store"
import { LISTINGS_QUERY_KEY } from "./useListings"
import { useActionMutation } from "../useActionMutation"
import { updateServiceOffer } from "@/actions/dashboard/listings/actions"

export const useOfferEdit = (offerId: string) => {
  const setIsEditing = useActiveListingStore((store) => store.setIsEditing)

  return useActionMutation<Offer>((data) => updateServiceOffer(offerId, data.offer), [LISTINGS_QUERY_KEY], {
    closeModal: false,
    onSuccess: () => setIsEditing(false),
  })
}