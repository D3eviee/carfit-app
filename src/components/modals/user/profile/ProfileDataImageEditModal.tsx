'use client'
import Image from "next/image"
import { Trash } from "lucide-react"
import default_user_image from "@/../public/default_user_image.png"
import { Spinner } from "@/components/spinner"
import { useToastStore } from "@/lib/store"
import { ALLOWED_IMAGE_TYPES, checkImageType } from "@/utils"
import { useClientProfileData } from "@/lib/hooks/client/profile/useClientProfileData"
import { useClientProfilePhotoUpload } from "@/lib/hooks/client/profile/useClientProfilePhotoUpload"
import { useClientProfilePhotoDelete } from "@/lib/hooks/client/profile/useClientProfilePhotoDelete"

export const ProfileDataImageEditModal = () => {
  const showToast = useToastStore((store) => store.showToast)
  const { data: profile, isPending: isProfilePending } = useClientProfileData()
  const { mutate: uploadImage, isPending: isUploading } = useClientProfilePhotoUpload()
  const { mutate: deleteImage, isPending: isDeleting } = useClientProfilePhotoDelete()

  const image = profile?.image ?? null
  const isBusy = isUploading || isDeleting || isProfilePending

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = "" // lets the same file be picked again
    if (!file) return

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
          <Image sizes="96px" src={image || default_user_image} fill className="object-cover rounded-full" alt="Zdjęcie profilowe" />
        )}
      </div>

      {/* IMAGE BUTTONS */}
      <div className="w-full flex flex-col gap-4">
        <div className="w-full flex flex-row gap-4">
          {/* UPLOAD */}
          <label className="w-full flex items-center justify-center bg-[#F2F2F7] rounded-2xl shadow-bnw-y-small shadow-inner-glass hover:cursor-pointer hover:bg-[#E1E1E6] active:scale-105 py-2.5">
            <span className="text-[#0C0C0C] text-sm">Dodaj zdjęcie</span>
            <input
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
              className="sr-only"
              onChange={handleImageUpload}
              disabled={isBusy}
            />
          </label>

          {/* DELETE */}
          {image && (
            <button
              type="button"
              aria-label="Usuń zdjęcie"
              onClick={() => deleteImage()}
              disabled={isBusy}
              className="h-fit bg-red-400 px-2.5 py-2.5 text-center rounded-2xl hover:cursor-pointer shadow-bnw-y-small shadow-inner-glass active:scale-105 disabled:cursor-not-allowed"
            >
              <Trash size={20} color="white" strokeWidth={2} aria-hidden />
            </button>
          )}
        </div>
        <p className="w-full pl-0.5 text-xs text-[#363638] text-pretty font-light leading-3.5">
          Dozwolony format
          <span className="font-semibold"> .jpg .jpeg .png</span> (maks. 5 MB)
        </p>
      </div>
    </div>
  )
}