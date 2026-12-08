
import { ClientAnnouncementDetails } from "@/actions/client/announcments/actions"
import UserAnnouncmentPageOffersItem from "./UserAnnouncementOffersItem"

export const UserAnnouncementOffers = ({ announcementOffers }: { announcementOffers: ClientAnnouncementDetails["announcementOffers"] }) => {
  return (
    <div className="flex flex-col gap-10 border-[0.5px] border-[#D4D4D4] rounded-2xl px-6 py-6">
      <h2 className="text-main-black font-semibold text-2xl px-2">Oferty</h2>
      {announcementOffers.length === 0 ? (
        <p className="w-full text-sm font-light text-main-black text-center">Brak ofert</p>
      ) : (
        <div className="flex flex-col gap-6">
          {announcementOffers.map((offer) => (
            <UserAnnouncmentPageOffersItem key={offer.offerId} offerData={offer} />
          ))}
        </div>
      )}
    </div>
  )
}