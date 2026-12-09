'use client'
import { use } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Spinner } from "@/components/spinner"
import { Error as ErrorState } from "@/components/error"
import { UserAnnouncmentCancelButton } from "@/components/user/announcements/UserAnnouncementCancelButton"
import { UserAnnouncementCloseButton } from "@/components/user/announcements/UserAnnouncementCloseButton"
import { UserAnnouncementHeader } from "@/components/user/announcements/UserAnnouncementHeader"
import { UserAnnouncementOffers } from "@/components/user/announcements/UserAnnouncementOffers"
import { useClientAnnouncement } from "@/lib/hooks/client/announcement/useClientAnnouncement"

export default function AnnouncementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: announcement, status } = useClientAnnouncement(id)

  if (status === "pending") return <Spinner />
  if (status === "error") return <ErrorState />

  const { announcementData, announcementOffers } = announcement

  return (
    <div className="w-full flex flex-col gap-8 px-4 md:px-12 xl:px-40 2xl:px-60">
      {/* BACK BTN */}
      <Link
        href="/user/announcements"
        aria-label="Wróć do ogłoszeń"
        className="w-fit backdrop-blur-xs ring-1 ring-white shadow-sm rounded-full inset-shadow-glass p-2 hover:cursor-pointer hover:bg-[#FAFAFA]/30 hover:scale-105 active:scale-95 transition duration-75 ease-in"
      >
        <ChevronLeft color="#191919" size={25} strokeWidth={1.5} aria-hidden />
      </Link>

      <div className="w-full flex flex-row gap-12">
        <div className="w-full flex flex-col gap-8">
          <UserAnnouncementHeader announcementData={announcementData} />
          <UserAnnouncementOffers announcementOffers={announcementOffers} />
        </div>

        {announcementData.status === "open" && (
          <div className="w-2/5 flex flex-col gap-4">
            <UserAnnouncmentCancelButton announcementId={announcementData.id} />
            <UserAnnouncementCloseButton announcementId={announcementData.id} />
          </div>
        )}
      </div>
    </div>
  )
}

 