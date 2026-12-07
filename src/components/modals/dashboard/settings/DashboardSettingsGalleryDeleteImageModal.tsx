'use client'
import { Spinner } from "@/components/spinner"
import { ExitModalButton } from "../../exit-modal-button"
import { useSettingsDeleteImage } from "@/lib/hooks/dashboard/useSettingsDeleteImage"

export const DashboardSettingsGalleryDeleteImageModal = ({ imageId }: { imageId: string }) => {
  const { mutate: deleteImage, isPending } = useSettingsDeleteImage()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-image-title"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <p id="delete-image-title" className="text-main-black text-middle leading-none font-semibold">
        Czy na pewno chcesz usunąć zdjęcie?
      </p>
      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="button"
          onClick={() => deleteImage(imageId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] text-white rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-xs disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : "Usuń"}
        </button>
      </div>
    </div>
  )
}