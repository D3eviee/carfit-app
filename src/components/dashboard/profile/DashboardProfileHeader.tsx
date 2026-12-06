import Image from "next/image"
import { format } from "date-fns"
import { pl } from "date-fns/locale"
import { capitalize } from "@/lib/appointment"
import defaultUserImage from "@/../public/ananymous_image.jpg"
import { DashboardProfileContainerWrapper } from "./dashoboard-profile-container-wrapper"

type DashboardProfileHeaderProps = {
  owner: string
  image: string | null
  createdAt: Date
}

export const DashboardProfileHeader = ({ createdAt, image, owner }: DashboardProfileHeaderProps) => {
  const memberSince = `${format(createdAt, "d")} ${capitalize(format(createdAt, "LLLL", { locale: pl }))} ${format(createdAt, "y")}`

  return (
    <DashboardProfileContainerWrapper>
      <div className="w-full flex flex-row items-center gap-5">
        <div className="relative flex justify-center items-center rounded-full aspect-square min-h-20 min-w-20 max-h-24 max-w-24 overflow-clip">
          <Image src={image || defaultUserImage} fill sizes="96px" className="object-cover shadow-md" alt="" />
        </div>
        <div className="w-full flex flex-col gap-1">
          <h1 className="text-xl text-main-black font-semibold leading-none">{owner}</h1>
          <p className="text-sm text-[#363638] font-normal">Członek od: {memberSince}</p>
        </div>
      </div>
    </DashboardProfileContainerWrapper>
  )
}