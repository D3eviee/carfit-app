import { format } from "date-fns"
import Link from "next/link"
import { polishPlural } from "@/lib/plural"
import { ClientAnnouncementListItem } from "@/actions/client/announcments/actions"
import { UserAnnouncementStatusTag } from "./UserAnnouncementStatusTag"
import { UserAnnouncementListItemTag } from "./UserAnnouncementListItemTag"

const offersLabel = (count: number) =>
  count === 0 ? "Brak ofert" : `${count} ${polishPlural(count, "oferta", "oferty", "ofert")}`

export const UserAnnouncementListItem = ({ announcementData }: { announcementData: ClientAnnouncementListItem }) => {
  const { id, createdAt, status, title, category, description, brand, model, offersCount } = announcementData

  const tags = [
    format(createdAt, "d.MM.y"),
    category,
    brand ? `${brand} ${model ?? ""}`.trim() : null,
  ].filter((tag): tag is string => Boolean(tag))

  return (
    <Link href={`/user/announcements/${id}`}>
      <div className="flex flex-col gap-4 border-1 border-[#D4D4D4] rounded-3xl px-6 py-6 hover:cursor-pointer hover:border-[#AAA] transition-all ease-in duration-75 active:scale-[0.99]">
        <div className="flex flex-row gap-4">
          <UserAnnouncementStatusTag status={status} />
          {tags.map((tag) => (
            <UserAnnouncementListItemTag key={tag} label={tag} />
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="text-main-black font-semibold text-xl">{title}</h2>
          <p className="text-main-black font-light text-sm line-clamp-3">{description}</p>
        </div>

        <p className="text-main-black font-semibold text-middle">{offersLabel(offersCount)}</p>
      </div>
    </Link>
  )
}