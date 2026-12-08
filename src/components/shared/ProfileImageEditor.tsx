'use client'
import Image from "next/image"
import { Trash } from "lucide-react"
import defaultUserImage from "@/../public/default_user_image.png"
import { Spinner } from "@/components/spinner"
import { useToastStore } from "@/lib/store"
import { ALLOWED_IMAGE_TYPES, checkImageType } from "@/utils"

type ProfileImageEditorProps = {
  image: string | null
  isLoading: boolean
  isUploading: boolean
  isDeleting: boolean
  onUpload: (formData: FormData) => void
  onDelete: () => void
}

// Shared by client profile and business dashboard profile – data and actions come from the caller
export const ProfileImageEditor = ({ image, isLoading, isUploading, isDeleting, onUpload, onDelete }: ProfileImageEditorProps) => {
  const showToast = useToastStore((store) => store.showToast)
  const isBusy = isLoading || isUploading || isDeleting

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = "" // lets the same file be picked again
    if (!file) return // dialog cancelled

    const formData = checkImageType(file)
    if (!formData) {
      showToast("Dozwolone są pliki .jpg i .png do 5 MB", "error")
      return
    }
    onUpload(formData)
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
              accept={ALLOWED_IMAGE_TYPES.join(",")}
              className="sr-only"
              onChange={handleImageUpload}
              disabled={isBusy}
            />
          </label>

          {image && (
            <button
              type="button"
              aria-label="Usuń zdjęcie"
              onClick={onDelete}
              disabled={isBusy}
              className="h-fit bg-red-400 px-2.5 py-2.5 text-center rounded-2xl hover:cursor-pointer shadow-bnw-y-small shadow-inner-glass active:scale-105 disabled:cursor-not-allowed"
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