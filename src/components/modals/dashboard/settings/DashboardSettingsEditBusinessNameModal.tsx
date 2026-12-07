'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { BusinessName, businessNameSchema } from "@/lib/schema"
import { useSettingsSaveBusinessName } from "@/lib/hooks/dashboard/useSettingsSaveBusinessName"
import { Spinner } from "@/components/spinner"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { ExitModalButton } from "../../exit-modal-button"

export const DashboardSettingsEditBusinessNameModal = ({ businessName }: { businessName: string }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<BusinessName>({
    resolver: zodResolver(businessNameSchema),
    defaultValues: { businessName },
  })

  const { mutate: saveName, isPending } = useSettingsSaveBusinessName()
  const isUnchanged = watch("businessName").trim() === businessName

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zmień nazwę serwisu"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col px-4 pt-6 pb-4 bg-white ring-1 ring-white inset-shadow-white rounded-4xl"
    >
      <form noValidate onSubmit={handleSubmit((data) => saveName(data))} className="flex flex-col gap-5">
        <div className="w-full flex flex-col gap-2.5">
          <FormLabel htmlFor="businessName" labelText="Nazwa serwisu" />
          <FormInput id="businessName" type="text" autoComplete="organization" {...register("businessName")} />
          <FormError error={errors.businessName?.message} />
        </div>

        <div className="w-full flex flex-row gap-2.5">
          <ExitModalButton />
          <button
            type="submit"
            disabled={isPending || isUnchanged}
            aria-busy={isPending}
            className="w-full text-center justify-center py-2.5 bg-[#333] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#222] active:scale-xs transition duration-75 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? <Spinner color="#FFF" /> : <span className="text-white">Zapisz</span>}
          </button>
        </div>
      </form>
    </div>
  )
}