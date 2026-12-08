'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ChangeClientProfileData, changeClientProfileData } from "@/lib/schema"
import { ModalButtonBack } from "../../../buttons/ModalButtonBack"
import { FormError } from "../../../forms/FormError"
import { ProfileImageEditor } from "@/components/shared/ProfileImageEditor"
import { useClientProfileData } from "@/lib/hooks/client/profile/useClientProfileData"
import { useClientProfileDataEdit } from "@/lib/hooks/client/profile/useClientProfileDataEdit"
import { ProfileModalSubmitButton } from "./ProfileModalSubmitButton"
import { ProfileModalInput } from "./ProfileModalInput"
import { ProfileModalLabel } from "./ProfileModalLabel"
import { useClientProfilePhotoUpload } from "@/lib/hooks/client/profile/useClientProfilePhotoUpload"
import { useClientProfilePhotoDelete } from "@/lib/hooks/client/profile/useClientProfilePhotoDelete"

type ProfileDataEditModalProps = {
  name: string
  email: string
  phone: string
}

export const ProfileDataEditModal = ({ name, phone, email }: ProfileDataEditModalProps) => {
  const { register, formState: { errors }, handleSubmit, watch } = useForm<ChangeClientProfileData>({
    resolver: zodResolver(changeClientProfileData),
    defaultValues: { name, email, phone },
  })

  const [newName, newEmail, newPhone] = watch(["name", "email", "phone"])
  const isUnchanged = newName === name && newEmail === email && newPhone === phone

  const { mutate: saveProfile, isPending } = useClientProfileDataEdit()
  const { data: profile, isPending: isProfilePending } = useClientProfileData()
  const { mutate: uploadImage, isPending: isUploading } = useClientProfilePhotoUpload()
  const { mutate: deleteImage, isPending: isDeleting } = useClientProfilePhotoDelete()

  return (
    <div className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl">
      {/* NAV */}
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10 pb-8">
        <ProfileImageEditor
          image={profile?.image ?? null}
          isLoading={isProfilePending}
          isUploading={isUploading}
          isDeleting={isDeleting}
          onUpload={uploadImage}
          onDelete={() => deleteImage()}
        />

        <form noValidate onSubmit={handleSubmit((data) => saveProfile(data))} className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="name" labelText="Imię i nazwisko" />
            <ProfileModalInput type="text" id="name" autoComplete="name" maxLength={80} register={register("name")} />
            <FormError error={errors.name?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="email" labelText="Email" />
            <ProfileModalInput type="email" id="email" autoComplete="email" maxLength={254} register={register("email")} />
            <FormError error={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="phone" labelText="Numer telefonu" />
            <ProfileModalInput type="tel" inputMode="tel" id="phone" autoComplete="tel-national" register={register("phone")} />
            <FormError error={errors.phone?.message} />
          </div>

          <ProfileModalSubmitButton isPending={isPending} disabled={isUnchanged || isPending} />
        </form>
      </div>
    </div>
  )
}