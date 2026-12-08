'use client'
import Image from "next/image"
import { format } from "date-fns"
import { pl } from "date-fns/locale"
import default_user_image from "@/../public/default_user_image.png"
import { ProfileContainerWrapper } from "./ProfileContainerWrapper"
import { ClientProfile } from "@/actions/client/profile/actions"

type HeaderData = Pick<ClientProfile, "name" | "image" | "createdAt">

export const ProfileHeader = ({ headerData }: { headerData: HeaderData }) => {
  const { createdAt, image, name } = headerData
  const month = format(createdAt, "LLLL", { locale: pl })
  const memberSince = `${format(createdAt, "d")} ${month[0].toUpperCase()}${month.slice(1)} ${format(createdAt, "y")}`

  return (
    <ProfileContainerWrapper>
      <div className="w-full flex flex-row items-center gap-5">
        <div className="relative flex justify-center items-center rounded-full aspect-square min-h-20 min-w-20 max-h-24 max-w-24 overflow-clip">
          <Image src={image || default_user_image} fill sizes="96px" className="object-cover shadow-md" alt={`Zdjęcie profilowe: ${name}`} />
        </div>
        <div className="w-full flex flex-col gap-1">
          <h1 className="text-xl text-main-black font-semibold leading-none">{name}</h1>
          <p className="text-sm text-[#363638] font-normal">Członek od: {memberSince}</p>
        </div>
      </div>
    </ProfileContainerWrapper>
  )
}