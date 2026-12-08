import { ClientAnnouncementDetails } from "@/actions/client/announcments/actions"
import { displayAddedTime } from "@/utils"
import { UserAnnouncementStatusTag } from "./UserAnnouncementStatusTag"

type HeaderData = ClientAnnouncementDetails["announcementData"]

const formatCar = ({ brand, model, year }: HeaderData) => {
  if (!brand) return "—"
  const name = `${brand} ${model ?? ""}`.trim()
  return year ? `${name} (${year})` : name
}

export const UserAnnouncementHeader = ({ announcementData }: { announcementData: HeaderData }) => {
  const { status, createdAt, title, category, town, district, description } = announcementData

  const detailTags = [
    { label: "Kategoria", value: category },
    { label: "Preferowana lokalizacja", value: [town, district].filter(Boolean).join(" - ") || "—" },
    { label: "Pojazd", value: formatCar(announcementData) },
  ]

  return (
    <div className="flex flex-col gap-10 border-[0.5px] border-[#D4D4D4] rounded-3xl px-6 py-6">
      {/* STATUS AND DATE */}
      <div className="flex flex-row gap-4">
        <UserAnnouncementStatusTag status={status} />
        <div className="w-fit h-fit px-4 py-1 text-xs rounded-lg bg-[#F2F2F7] font-medium">{displayAddedTime(createdAt)}</div>
      </div>

      {/* TITLE AND TAGS */}
      <div className="flex flex-col gap-6">
        <h1 className="text-main-black font-semibold text-2xl">{title}</h1>
        <dl className="flex flex-col gap-4">
          {detailTags.map((item) => (
            <div key={item.label} className="h-fit w-fit bg-[#F2F2F7] flex flex-row gap-1 px-3 py-1 rounded-lg border-[0.5px] border-[#D4D4D4]">
              <dt className="text-main-black text-sm font-medium">{item.label}:</dt>
              <dd className="text-main-black text-sm font-light">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-main-black font-medium text-base">Opis</h2>
        <p className="text-main-black font-light text-middle whitespace-pre-line">{description}</p>
      </div>
    </div>
  )
}