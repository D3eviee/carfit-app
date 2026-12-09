import { ArrowDownToDot, CarFront, Library, Phone, User } from "lucide-react"
import { formatPhoneNumber } from "@/utils"
import { Listing } from "@/actions/dashboard/listings/actions"

export const DashboardListingsDetailsViewTags = ({ listing }: { listing: Listing }) => {
  const details = [
    { label: "Klient", icon: User, data: listing.clientName },
    { label: "Telefon", icon: Phone, data: listing.clientPhone ? formatPhoneNumber(listing.clientPhone) : null },
    { label: "Preferowana lokacja", icon: ArrowDownToDot, data: `${listing.town} - ${listing.district}` },
    { label: "Kategoria", icon: Library, data: listing.category },
    { label: "Samochód", icon: CarFront, data: listing.brand ? `${listing.brand} ${listing.model ?? ""}`.trim() : null },
  ]

  return (
    <dl className="flex flex-col">
      {details.map(({ label, icon: Icon, data }) => (
        <div key={label} className="flex flex-row justify-between border-b-[#D4D4D4] border-b-[0.5px] last-of-type:border-b-0 px-1 py-2.5">
          <dt className="flex flex-row gap-3 items-center">
            <Icon size={20} strokeWidth={1} color="#1E6EF3" aria-hidden />
            <span className="text-sm text-main-black font-normal">{label}</span>
          </dt>
          <dd className="text-sm text-main-black font-light">{data || "—"}</dd>
        </div>
      ))}
    </dl>
  )
}