'use client'

import { ChangeEvent } from "react"
import { Upload } from "lucide-react"
import { useToastStore } from "@/lib/store"
import { useSettingsUploadImage } from "@/lib/hooks/dashboard/useSettingsUploadImage"
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES, cn } from "@/utils"

export const DashboardSettingsGalleryUploadButton = () => {
  const showToast = useToastStore((store) => store.showToast)
  const { mutate: upload, isPending } = useSettingsUploadImage()

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = "" // lets the same file be picked again
    if (!file) return

    if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
      showToast("Wymagany format pliku JPG/PNG!", "error")
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      showToast("Zdjęcie może mieć maksymalnie 5 MB", "error")
      return
    }

    upload(file)
  }

  return (
    <div className="h-fit w-full flex flex-row justify-end">
      <label
        className={cn(
          "flex w-fit text-center text-sm px-3 py-2 rounded-2xl bg-linear-to-b from-[#313131] to-[#141414] shadow-md text-[#F2F2F7] hover:cursor-pointer hover:bg-[#333333] gap-2 has-focus-visible:ring-2 has-focus-visible:ring-[#313131]/40",
          isPending && "opacity-60 cursor-not-allowed hover:cursor-not-allowed"
        )}
      >
        <Upload size={18} color="#FFF" strokeWidth={1.5} aria-hidden /> Dodaj zdjęcie
        <input
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(",")}
          className="sr-only"
          disabled={isPending}
          onChange={handleUpload}
        />
      </label>
    </div>
  )
}