'use client'
import { Offer } from "@/lib/schema"
import { LISTINGS_QUERY_KEY } from "./useListings"
import { useActionMutation } from "../useActionMutation"
import { addServiceOffer } from "@/actions/dashboard/listings/actions"

export const useOfferAdd = (announcementId: string) =>
  useActionMutation<Offer>((data) => addServiceOffer(announcementId, data.offer), [LISTINGS_QUERY_KEY], { closeModal: false })