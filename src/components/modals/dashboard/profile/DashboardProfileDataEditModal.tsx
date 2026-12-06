'use client'
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { dashboardProfileEditPersonalData, DashboardProfileEditPersonalData } from "@/lib/schema"
import { formatPhoneInput } from "@/utils"
import { useEditDashboardProfileData } from "@/lib/hooks/dashboard/useEditDashboardProfileData"
import { ModalButtonBack } from "@/components/buttons/modal-back-button"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { DashboardProfileModalSubmitButton } from "./DashboardProfileModalSubmitButton"
import { DashboardProfileDataEditImage } from "./DashboardProfileDataEditImage"

type DashboardProfileDataEditModalProps = {
  owner: string
  email: string
  phone: string
}

export const DashboardProfileDataEditModal = ({ owner, email, phone }: DashboardProfileDataEditModalProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<DashboardProfileEditPersonalData>({
    resolver: zodResolver(dashboardProfileEditPersonalData),
    defaultValues: { owner, email, phone: formatPhoneInput(phone) },
  })

  const { mutate: saveProfile, isPending } = useEditDashboardProfileData()

  const [currentOwner, currentEmail, currentPhone] = watch(["owner", "email", "phone"])
  const isUnchanged =
    currentOwner.trim() === owner &&
    currentEmail.trim().toLowerCase() === email &&
    currentPhone.replace(/\s/g, "") === phone

  const phoneField = register("phone")

  const onSubmit: SubmitHandler<DashboardProfileEditPersonalData> = (data) => saveProfile(data)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edytuj profil"
      className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl"
    >
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10 pb-8">
        <DashboardProfileDataEditImage />

        <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <FormLabel htmlFor="owner" labelText="Imię i nazwisko" />
            <FormInput id="owner" type="text" autoComplete="name" {...register("owner")} />
            <FormError error={errors.owner?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <FormLabel htmlFor="email" labelText="Email" />
            <FormInput id="email" type="email" autoComplete="email" {...register("email")} />
            <FormError error={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <FormLabel htmlFor="phone" labelText="Numer telefonu" />
            <FormInput
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              {...phoneField}
              onChange={(e) => {
                e.target.value = formatPhoneInput(e.target.value)
                phoneField.onChange(e)
              }}
            />
            <FormError error={errors.phone?.message} />
          </div>

          <DashboardProfileModalSubmitButton disabled={isUnchanged} isPending={isPending} />
        </form>
      </div>
    </div>
  )
}