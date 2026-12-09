'use client'
import { deleteServiceOffer } from "@/actions/dashboard/listings/actions"
import { useActionMutation } from "../useActionMutation"
import { LISTINGS_QUERY_KEY } from "./useListings"

// Used by the delete modal: deleteOffer(offerId)
export const useOfferDelete = () => useActionMutation<string>(deleteServiceOffer, [LISTINGS_QUERY_KEY])