'use client'
import { ProfileImageEditor } from "@/components/shared/ProfileImageEditor"
import { useDashboardProfilePhotoDelete } from "@/lib/hooks/dashboard/profile/useDashboardProfilePhotoDelete"
import { useBusinessProfile } from "@/lib/hooks/dashboard/useBusinessProfile"
import { useDashboardProfilePhotoUpload } from "@/lib/hooks/dashboard/profile/useDashboardProfilePhotoUpload"

export const DashboardProfileDataEditImage = () => {
  const { data: profile, isPending: isProfilePending } = useBusinessProfile()
  const { mutate: uploadImage, isPending: isUploading } = useDashboardProfilePhotoUpload()
  const { mutate: deleteImage, isPending: isDeleting } = useDashboardProfilePhotoDelete()

  return (
    <ProfileImageEditor
      image={profile?.image ?? null}
      isLoading={isProfilePending}
      isUploading={isUploading}
      isDeleting={isDeleting}
      onUpload={uploadImage}
      onDelete={() => deleteImage()}
    />
  )
}
