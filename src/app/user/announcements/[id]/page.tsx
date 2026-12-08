'use client'
import { Spinner } from "@/components/spinner";
import { Error } from "@/components/error";
import { use } from "react";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useClientAnnouncement } from "@/lib/hooks/client/useClientAnnouncement";
import { UserAnnouncmentCancelButton } from "@/components/user/announcements/UserAnnouncementCancelButton";
import { UserAnnouncementCloseButton } from "@/components/user/announcements/UserAnnouncementCloseButton";
import { UserAnnouncementHeader } from "@/components/user/announcements/UserAnnouncementHeader";
import { UserAnnouncementOffers } from "@/components/user/announcements/UserAnnouncementOffers";

export default function AnnouncementsPage({ params }: { params: Promise<{ id: string }> }){
  // getting business id from url
  const unwrappedParams = use(params)
  const id = unwrappedParams.id.slice(-36)
  // fetching data
  const {data: announcement, status} = useClientAnnouncement(id)
  if(status == "pending") return <Spinner/>
  if(status == "error") return <Error/>

  return (
    <div className='w-full flex flex-col gap-8 px-4 md:px-12 xl:px-40 2xl:px-60'>
      { /* BACK BTN */ }
      <Link 
        href="/user/announcements/"
        className="w-fit bg-main-[#F2F2F7]/30 backdrop-blur-xs ring-1 ring-white shadow-sm rounded-full inset-shadow-glass p-2 hover:cursor-pointer hover:bg-[#FAFAFA]/30 hover:scale-105 active:scale-95 transition duration-75 ease-in"
      >
        <ChevronLeft color={"#191919"} size={25} strokeWidth={1.5}/>
      </Link>

      <div className="w-full flex flex-row gap-12">
        <div className="w-full flex flex-col gap-8">
          <UserAnnouncementHeader announcementData={announcement.announcementData}/>
          <UserAnnouncementOffers announcementOffers={announcement.announcementOffers}/>
        </div>

        { announcement.announcementData.status == "open" && 
          <div className="w-2/5 flex flex-col gap-4">
            <UserAnnouncmentCancelButton announcementId={announcement.announcementData.id} /> 
            <UserAnnouncementCloseButton announcementId={announcement.announcementData.id} />
          </div>
        }
      </div>
    </div>
  )
}