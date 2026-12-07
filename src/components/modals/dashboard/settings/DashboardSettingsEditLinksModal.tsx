'use client'
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { BusinessSocialLinks, businessSocialLinksSchema } from "@/lib/schema"
import { useSettingUpdateSocialLinks } from "@/lib/hooks/dashboard/useSettingsUpdateSocialLinks"
import { ModalButtonBack } from "@/components/buttons/ModalButtonBack"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { DashboardSettingsSaveButton } from "./DashboardSettingsSaveButton"

type DashboardSettingsEditLinksModalProps = {
  facebookUrl?: string | null
  instagramUrl?: string | null
  websiteUrl?: string | null
}

const LINK_FIELDS = [
  { id: "facebookUrl", label: "Facebook", placeholder: "https://facebook.com/twoj-serwis" },
  { id: "instagramUrl", label: "Instagram", placeholder: "https://instagram.com/twoj-serwis" },
  { id: "websiteUrl", label: "Strona internetowa", placeholder: "https://twoj-serwis.pl" },
] as const

export const DashboardSettingsEditLinksModal = (props: DashboardSettingsEditLinksModalProps) => {
  const initial: BusinessSocialLinks = {
    facebookUrl: props.facebookUrl ?? "",
    instagramUrl: props.instagramUrl ?? "",
    websiteUrl: props.websiteUrl ?? "",
  }

  const { register, handleSubmit, watch, formState: { errors } } = useForm<BusinessSocialLinks>({
    resolver: zodResolver(businessSocialLinksSchema),
    defaultValues: initial,
  })

  const { mutate: saveLinks, isPending } = useSettingUpdateSocialLinks()

  const [facebookUrl, instagramUrl, websiteUrl] = watch(["facebookUrl", "instagramUrl", "websiteUrl"])
  const isUnchanged =
    facebookUrl.trim() === initial.facebookUrl &&
    instagramUrl.trim() === initial.instagramUrl &&
    websiteUrl.trim() === initial.websiteUrl

  const onSubmit: SubmitHandler<BusinessSocialLinks> = (data) => saveLinks(data)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edytuj linki"
      className="w-full h-full flex flex-col gap-10 bg-white sm:max-w-[600px] sm:h-fit sm:rounded-4xl sm:inset-shadow-glass sm:shadow-xs sm:ring sm:ring-[#D4D4D4] sm:py-5"
    >
      <div className="w-full px-4 py-4">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10">
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-6">
          {LINK_FIELDS.map((field) => (
            <div key={field.id} className="flex flex-col gap-2.5">
              <FormLabel htmlFor={field.id} labelText={field.label} />
              <FormInput
                id={field.id}
                type="url"
                inputMode="url"
                placeholder={field.placeholder}
                {...register(field.id)}
              />
              <FormError error={errors[field.id]?.message} />
            </div>
          ))}

          <DashboardSettingsSaveButton type="submit" isPending={isPending} disabled={isUnchanged || isPending} />
        </form>
      </div>
    </div>
  )
}