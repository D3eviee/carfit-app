import { getListings } from "@/actions/dashboard/listings/actions"
import { useQuery } from "@tanstack/react-query"

export const LISTINGS_QUERY_KEY = ["dashboard-listings"] as const

export const useListings = () => {
    return useQuery({
        queryKey: LISTINGS_QUERY_KEY,
        queryFn: async () => {
            const response = await getListings()
            if (!response.success) throw new Error(response.message)
                return { isPublic: response.isPublic, listings: response.data }
        },
    })
}