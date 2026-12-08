'use client'
import { Spinner } from "../../../spinner"
import { ExitModalButton } from "../../ExitModalButton"
import { useClientAnnouncementClose } from "@/lib/hooks/client/announcement/useClientAnnouncementClose"

export const UserAnnouncementCloseModal = ({ announcementId }: { announcementId: string }) => {
  const { mutate: closeAnnouncement, isPending } = useClientAnnouncementClose()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="close-announcement-title"
      aria-describedby="close-announcement-description"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <div className="flex flex-col gap-2.5 px-2">
        <h2 id="close-announcement-title" className="text-main-black text-middle leading-5.5 font-semibold">
          Czy na pewno chcesz zamknąć ogłoszenie?
        </h2>
        <p id="close-announcement-description" className="text-main-black text-sm leading-none">
          Czynność ta jest nieodwracalna.
        </p>
      </div>

      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />

        <button
          type="button"
          onClick={() => closeAnnouncement(announcementId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#1E6EF3] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#2F5FF4] active:scale-105 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <p className="text-[#FFF]">Zamknij</p>}
        </button>
      </div>
    </div>
  )
}