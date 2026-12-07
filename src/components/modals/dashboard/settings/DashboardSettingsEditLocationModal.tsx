'use client'
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LocationSettings, locationSettingsSchema } from "@/lib/schema"
import { formatZipcodeInput } from "@/utils"
import { useSettingUpdateLocation } from "@/lib/hooks/dashboard/useSettingsUpdateLocation"
import { ModalButtonBack } from "@/components/buttons/ModalButtonBack"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { DashboardSettingsSaveButton } from "./DashboardSettingsSaveButton"

type DashboardSettingsEditLocationModalProps = {
  locationData: LocationSettings
}

const TEXT_FIELDS = [
  { id: "town", label: "Miasto", autoComplete: "address-level2" },
  { id: "district", label: "Dzielnica", autoComplete: "address-level3" },
] as const

export const DashboardSettingsEditLocationModal = ({ locationData }: DashboardSettingsEditLocationModalProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<LocationSettings>({
    resolver: zodResolver(locationSettingsSchema),
    defaultValues: locationData,
  })

  const { mutate: saveLocation, isPending } = useSettingUpdateLocation()

  const [town, district, zipcode, street] = watch(["town", "district", "zipcode", "street"])
  const isUnchanged =
    town.trim() === locationData.town &&
    district.trim() === locationData.district &&
    zipcode.trim() === locationData.zipcode &&
    street.trim() === locationData.street

  const zipcodeField = register("zipcode")
  const onSubmit: SubmitHandler<LocationSettings> = (data) => saveLocation(data)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edytuj lokalizację"
      className="w-full h-full flex flex-col gap-10 bg-white sm:max-w-[400px] sm:h-fit sm:rounded-4xl sm:inset-shadow-glass sm:shadow-xs sm:ring sm:ring-[#D4D4D4] sm:py-5"
    >
      <div className="w-full px-4 py-4">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-6">
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-6">
          {TEXT_FIELDS.map((field) => (
            <div key={field.id} className="flex flex-col gap-2.5">
              <FormLabel htmlFor={field.id} labelText={field.label} />
              <FormInput id={field.id} type="text" autoComplete={field.autoComplete} {...register(field.id)} />
              <FormError error={errors[field.id]?.message} />
            </div>
          ))}

          <div className="flex flex-col gap-2.5">
            <FormLabel htmlFor="zipcode" labelText="Kod pocztowy" />
            <FormInput
              id="zipcode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              {...zipcodeField}
              onChange={(e) => {
                const isDeleting = (e.nativeEvent as InputEvent).inputType?.startsWith("delete") ?? false
                e.target.value = formatZipcodeInput(e.target.value, isDeleting)
                zipcodeField.onChange(e)
              }}
            />
            <FormError error={errors.zipcode?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <FormLabel htmlFor="street" labelText="Ulica" />
            <FormInput id="street" type="text" autoComplete="address-line1" {...register("street")} />
            <FormError error={errors.street?.message} />
          </div>

          <DashboardSettingsSaveButton type="submit" isPending={isPending} disabled={isUnchanged || isPending} />
        </form>
      </div>
    </div>
  )
}