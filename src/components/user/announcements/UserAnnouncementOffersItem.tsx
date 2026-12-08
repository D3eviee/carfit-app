import { ClientAnnouncementDetails } from "@/actions/client/announcments/actions"
import Image from "next/image"
import Link from "next/link"

type OfferData = ClientAnnouncementDetails["announcementOffers"][number]

export default function UserAnnouncementOffersItem({ offerData }: { offerData: OfferData }) {
  const { id, name, image, description, street, district, town, zipcode } = offerData
  const address = [street, district, town, zipcode].filter(Boolean).join(", ")

  return (
    <Link
      href={`/service/${encodeURIComponent(name)}-${id}`}
      className="hover:cursor-pointer hover:scale-[1.005] duration-150 transition-all ease-in-out"
    >
      <div className="flex flex-row border-[#D4D4D4] border-[0.5px] rounded-2xl overflow-clip">
        <div className="relative w-64 aspect-[4/3] shrink-0 bg-[#F2F2F7]">
          {image && <Image alt={name} src={image} fill sizes="256px" className="object-cover" />}
        </div>

        <div className="flex flex-col gap-6 px-6 py-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-main-black font-medium text-base leading-none">{name}</h3>
            <p className="text-main-black font-light text-middle leading-none whitespace-pre-line">{description}</p>
          </div>
          {address && (
            <p className="w-fit text-main-black px-4 py-1 bg-[#F2F2F2] rounded-md font-light text-sm leading-none">{address}</p>
          )}
        </div>
      </div>
    </Link>
  )
}