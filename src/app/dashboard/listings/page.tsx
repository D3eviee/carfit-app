'use client'
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader"
import { Spinner } from "@/components/spinner"
import { Error as ErrorState } from "@/components/error"
import { useActiveListingStore } from "@/lib/store"
import { DashboardListingsItem } from "@/components/dashboard/listings/DashboardListingsItem"
import { DashboardListingsDetailsView } from "@/components/dashboard/listings/DashboardListingsDetailsView"
import { useListings } from "@/lib/hooks/dashboard/listings/useListings"

export default function Listings() {
  const { data, status } = useListings()
  const activeListingId = useActiveListingStore((store) => store.activeListingId)
  
  if (status === "pending") return <Spinner />
  if (status === "error") return <ErrorState />

  const activeListing = data.listings.find((listing) => listing.id === activeListingId) ?? null
  
  return (
    <div className="h-full flex flex-col gap-10 w-full relative overflow-hidden">
      <DashboardPageHeader title="Ogłoszenia" subtitle="Bądź na bieżąco z potrzebami klientów i przyjmuj oferty" />

      {!data.isPublic ? (
        <div className="w-full h-full flex flex-row gap-8 overflow-hidden items-center justify-center">
          <p className="text-center text-sm text-main-black font-light">Aby zobaczyć ogłoszenia twój serwis musi być publiczny</p>
        </div>
      ) : (
        <div className="h-full flex flex-row gap-8 overflow-hidden">
          <div className="w-2/3 flex flex-col gap-4 overflow-auto scrollbar-none">
            {data.listings.length > 0 ? (
              data.listings.map((listing) => (
                <DashboardListingsItem key={listing.id} listing={listing} isActive={listing.id === activeListingId} />
              ))
            ) : (
              <p className="py-10 text-center text-sm text-main-black font-light">Brak ogłoszeń</p>
            )}
          </div>

          <DashboardListingsDetailsView listing={activeListing} />
        </div>
      )}
    </div>
  )
}