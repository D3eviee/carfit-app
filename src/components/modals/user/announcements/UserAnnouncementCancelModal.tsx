'use client'
import { useClientAnnouncementCancel } from "@/lib/hooks/client/announcement/useClientAnnouncementCancel"
import { Spinner } from "../../../spinner"
import { ExitModalButton } from "../../ExitModalButton"

export const UserAnnouncementCancelModal = ({ announcementId }: { announcementId: string }) => {
  const { mutate: cancelAnnouncement, isPending } = useClientAnnouncementCancel()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="cancel-announcement-title"
      aria-describedby="cancel-announcement-description"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <div className="flex flex-col gap-2.5 px-2">
        <h2 id="cancel-announcement-title" className="text-main-black text-middle leading-none font-semibold">
          Czy na pewno chcesz usunąć ogłoszenie?
        </h2>
        <p id="cancel-announcement-description" className="text-main-black text-sm leading-none">
          Czynność ta jest nieodwracalna.
        </p>
      </div>

      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />

        <button
          type="button"
          onClick={() => cancelAnnouncement(announcementId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-105 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <p className="text-[#FFF]">Usuń</p>}
        </button>
      </div>
    </div>
  )
}