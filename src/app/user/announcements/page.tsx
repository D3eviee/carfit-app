'use client'
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { UserAnnouncementAddButton } from "@/components/user/announcements/UserAnnouncementAddButton"
import { UserAnnouncementListItem } from "@/components/user/announcements/UserAnnouncementListItem"
import { useClientAnnouncements } from "@/lib/hooks/client/announcement/useClientAnnouncements"

export default function ClientAnnouncements() {
  const { data: announcements, status } = useClientAnnouncements()
  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <div className="w-full flex flex-col gap-8 px-4 md:px-12 xl:px-40 2xl:px-60">
      <div className="flex flex-row justify-between items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold text-main-black">Twoje ogłoszenia</h1>
          <p className="text-sm font-normal text-main-black">Dodawaj ogłoszenia i pozwól aby to warsztaty znalazły ciebie</p>
        </div>
        <UserAnnouncementAddButton />
      </div>

      <div className="flex flex-col gap-4">
        {announcements.length > 0 ? (
          announcements.map((announcement) => (
            <UserAnnouncementListItem key={announcement.id} announcementData={announcement} />
          ))
        ) : (
          <p className="py-10 text-center text-sm text-main-black font-light">Nie masz jeszcze żadnych ogłoszeń</p>
        )}
      </div>
    </div>
  )
}