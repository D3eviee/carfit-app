'use client'

import Image from "next/image"
import { Trash } from "lucide-react"
import defaultUserImage from "@/../public/default_user_image.png"
import { Spinner } from "@/components/spinner"
import { useToastStore } from "@/lib/store"
import { checkImageType } from "@/utils"
import { useBusinessProfile } from "@/lib/hooks/dashboard/useBusinessProfile"
import { useUploadDashboardProfilePhoto } from "@/lib/hooks/dashboard/useUploadDashboardProfilePhoto"
import { useRemoveDashboardProfilePhoto } from "@/lib/hooks/dashboard/useRemoveDashboardProfilePhoto"

export const DashboardProfileDataEditImage = () => {
  const showToast = useToastStore((store) => store.showToast)
  const { data: profile, isPending: isProfilePending } = useBusinessProfile()
  const { mutate: uploadImage, isPending: isUploading } = useUploadDashboardProfilePhoto()
  const { mutate: removeImage, isPending: isRemoving } = useRemoveDashboardProfilePhoto()

  const image = profile?.image ?? null
  const isBusy = isProfilePending || isUploading || isRemoving

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = "" // lets the same file be picked again
    if (!file) return // dialog cancelled

    const formData = checkImageType(file)
    if (!formData) {
      showToast("Dozwolone są pliki .jpg i .png do 5 MB", "error")
      return
    }
    uploadImage(formData)
  }

  return (
    <div className="w-full flex flex-row gap-8 items-center p-1">
      {/* IMAGE */}
      <div className="w-fit relative min-w-20 min-h-20 max-w-24 max-h-24 rounded-full overflow-hidden">
        {isBusy ? (
          <Spinner />
        ) : (
          <Image src={image || defaultUserImage} fill sizes="96px" className="object-cover rounded-full" alt="Zdjęcie profilowe" />
        )}
      </div>

      {/* IMAGE ACTIONS */}
      <div className="w-full flex flex-col gap-4">
        <div className="w-full flex flex-row gap-4">
          <label className="w-full flex items-center justify-center bg-[#F2F2F7] rounded-2xl shadow-bnw-y-small shadow-inner-glass hover:cursor-pointer hover:bg-[#E1E1E6] active:scale-105 py-2.5 focus-within:ring-2 focus-within:ring-[#D4D4D4]">
            <span className="text-[#0C0C0C] text-sm">Dodaj zdjęcie</span>
            <input
              type="file"
              accept="image/jpeg,image/png"
              className="sr-only"
              onChange={handleImageUpload}
              disabled={isUploading}
            />
          </label>

          {image && (
            <button
              type="button"
              aria-label="Usuń zdjęcie"
              onClick={() => removeImage()}
              disabled={isRemoving}
              className="h-fit bg-red-400 px-2.5 py-2.5 text-center rounded-2xl hover:cursor-pointer shadow-bnw-y-small shadow-inner-glass active:scale-105"
            >
              <Trash size={20} color="white" strokeWidth={2} aria-hidden />
            </button>
          )}
        </div>
        <p className="w-full pl-0.5 text-xs text-[#363638] text-pretty font-light leading-3.5">
          Dozwolony format <span className="font-semibold">.jpg .jpeg .png</span> (maks. 5 MB)
        </p>
      </div>
    </div>
  )
}