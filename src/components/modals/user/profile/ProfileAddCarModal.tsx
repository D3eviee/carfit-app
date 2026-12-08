'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormError } from "@/components/forms/FormError"
import { ModalButtonBack } from "../../../buttons/ModalButtonBack"
import { AddNewCar, addNewCarSchema } from "@/lib/schema"
import { useClientCarAdd } from "@/lib/hooks/client/profile/useClientCarAdd"
import { ProfileModalLabel } from "./ProfileModalLabel"
import { ProfileModalInput } from "./ProfileModalInput"
import { ProfileModalSubmitButton } from "./ProfileModalSubmitButton"

export const ProfileAddCarModal = () => {
  const { register, formState: { errors }, watch, handleSubmit } = useForm<AddNewCar>({
    resolver: zodResolver(addNewCarSchema),
    defaultValues: { brand: "", model: "", year: "" },
  })

  const [brand, model, year] = watch(["brand", "model", "year"])
  const isEmpty = !(brand && model && year)

  const { mutate: addCar, isPending } = useClientCarAdd()

  return (
    <div className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl">
      {/* NAV */}
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10 pb-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl text-main-black font-medium leading-none">Dodaj nowy pojazd</h2>
          <p className="text-sm text-main-black leading-5 font-light">
            Dodanie pojazdu ułatwia rezerwację oraz dostarcza serwisom informacji o twoim pojeździe
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit((data) => addCar(data))} className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="brand" labelText="Marka" />
            <ProfileModalInput type="text" id="brand" maxLength={40} register={register("brand")} />
            <FormError error={errors.brand?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="model" labelText="Model" />
            <ProfileModalInput type="text" id="model" maxLength={40} register={register("model")} />
            <FormError error={errors.model?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="year" labelText="Rok produkcji" />
            <ProfileModalInput type="text" inputMode="numeric" id="year" maxLength={4} register={register("year")} />
            <FormError error={errors.year?.message} />
          </div>

          <ProfileModalSubmitButton label="Dodaj pojazd" isPending={isPending} disabled={isEmpty || isPending} />
        </form>
      </div>
    </div>
  )
}