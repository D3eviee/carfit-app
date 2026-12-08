'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormError } from "@/components/forms/FormError"
import { ModalButtonBack } from "../../../buttons/ModalButtonBack"
import { AddNewCar, addNewCarSchema } from "@/lib/schema"
import { useClientCarEdit } from "@/lib/hooks/client/profile/useClientCarEdit"
import { ClientCar } from "@/actions/client/profile/actions"
import { ProfileDeleteCarButton } from "@/components/user/profile/ProfileDeleteCarButton"
import { ProfileModalLabel } from "./ProfileModalLabel"
import { ProfileModalInput } from "./ProfileModalInput"
import { ProfileModalSubmitButton } from "./ProfileModalSubmitButton"

export const ProfileCarEditModal = ({ car }: { car: ClientCar }) => {
  const { register, formState: { errors }, watch, handleSubmit } = useForm<AddNewCar>({
    resolver: zodResolver(addNewCarSchema),
    defaultValues: { brand: car.brand, model: car.model, year: String(car.year) },
  })

  const [brand, model, year] = watch(["brand", "model", "year"])
  const isUnchanged = brand === car.brand && model === car.model && year === String(car.year)

  const { mutate: saveCar, isPending } = useClientCarEdit(car.id)

  return (
    <div className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl">
      {/* NAV */}
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <form noValidate onSubmit={handleSubmit((data) => saveCar(data))} className="w-full flex flex-col gap-6 pb-8 px-8">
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

        <ProfileDeleteCarButton carId={car.id} />

        <ProfileModalSubmitButton isPending={isPending} disabled={isUnchanged || isPending} />
      </form>
    </div>
  )
}