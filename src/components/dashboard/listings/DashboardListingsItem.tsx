'use client'
import { cn } from "@/utils"
import { timeAgo } from "@/lib/time-ago"
import { useActiveListingStore } from "@/lib/store"
import { Listing } from "@/actions/dashboard/listings/actions"

export const DashboardListingsItem = ({ listing, isActive }: { listing: Listing; isActive: boolean }) => {
  const selectListing = useActiveListingStore((store) => store.selectListing)

  const tags = [
    `${listing.town} - ${listing.district}`,
    listing.category,
    listing.brand ? `${listing.brand} - ${listing.model ?? ""}`.trim() : null,
  ].filter(Boolean) as string[]

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onClick={() => selectListing(listing.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          selectListing(listing.id)
        }
      }}
      className={cn(
        "flex flex-col gap-4 border-[0.5px] border-[#D4D4D4] rounded-2xl px-6 py-6 hover:cursor-pointer active:border-1 outline-none focus-visible:ring-2 focus-visible:ring-[#D4D4D4]",
        isActive && "border-1"
      )}
    >
      <div className="flex flex-row gap-4">
        {tags.map((tag) => (
          <div key={tag} className="bg-[#f5f5f5] px-3 py-1 rounded-lg w-fit h-fit">
            <p className="text-main-black font-medium text-xs">{tag}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-main-black font-semibold text-2xl">{listing.title}</h2>
        <p className="text-[#666] text-middle line-clamp-2">{listing.description}</p>
      </div>

      <p className="text-xs text-main-black font-light">{timeAgo(listing.createdAt)}</p>
    </div>
  )
}