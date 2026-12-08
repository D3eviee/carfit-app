'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ChangePasswordInput, changePasswordSchema } from "@/lib/schema"
import { ModalButtonBack } from "../../../buttons/ModalButtonBack"
import { FormError } from "../../../forms/FormError"
import { useClientPasswordChange } from "@/lib/hooks/client/profile/useClientPasswordChange"
import { ProfileModalLabel } from "./ProfileModalLabel"
import { ProfileModalInput } from "./ProfileModalInput"
import { ProfileModalSubmitButton } from "./ProfileModalSubmitButton"

export const ProfileSecurityEditModal = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", repeatNewPassword: "" },
  })

  const [currentPassword, newPassword, repeatNewPassword] = watch(["currentPassword", "newPassword", "repeatNewPassword"])
  const isEmpty = !currentPassword || !newPassword || !repeatNewPassword

  const { mutate: changePassword, isPending } = useClientPasswordChange()

  return (
    <div className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl">
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10 pb-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl text-main-black font-medium leading-none">Utwórz nowe hasło</h2>
          <p className="text-sm text-main-black leading-5 font-light">
            Twoje hasło musi mieć co najmniej 8 znaków, jedną wielką literę i jedną cyfrę.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit((data) => changePassword(data))} className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="currentPassword" labelText="Aktualne hasło" />
            <ProfileModalInput type="password" id="currentPassword" autoComplete="current-password" register={register("currentPassword")} />
            <FormError error={errors.currentPassword?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="newPassword" labelText="Nowe hasło" />
            <ProfileModalInput type="password" id="newPassword" autoComplete="new-password" register={register("newPassword")} />
            <FormError error={errors.newPassword?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <ProfileModalLabel htmlFor="repeatNewPassword" labelText="Powtórz nowe hasło" />
            <ProfileModalInput type="password" id="repeatNewPassword" autoComplete="new-password" register={register("repeatNewPassword")} />
            <FormError error={errors.repeatNewPassword?.message} />
          </div>

          <ProfileModalSubmitButton isPending={isPending} disabled={isEmpty || isPending} />
        </form>
      </div>
    </div>
  )
}