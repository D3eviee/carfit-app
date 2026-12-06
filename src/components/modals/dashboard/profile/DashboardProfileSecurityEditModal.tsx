'use client'

import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ChangePasswordInput, changePasswordSchema } from "@/lib/schema"
import { useChangeDashboardProfilePassword } from "@/lib/hooks/dashboard/useChangeDashboardProfilePassword"
import { ModalButtonBack } from "@/components/buttons/modal-back-button"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { DashboardProfileModalSubmitButton } from "./DashboardProfileModalSubmitButton"

const PASSWORD_FIELDS = [
  { id: "currentPassword", label: "Aktualne hasło", autoComplete: "current-password" },
  { id: "newPassword", label: "Nowe hasło", autoComplete: "new-password" },
  { id: "repeatNewPassword", label: "Powtórz nowe hasło", autoComplete: "new-password" },
] as const

export const DashboardProfileSecurityEditModal = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", repeatNewPassword: "" },
  })

  const { changePassword, isLoading } = useChangeDashboardProfilePassword()

  const [currentPassword, newPassword, repeatNewPassword] = watch(["currentPassword", "newPassword", "repeatNewPassword"])
  const isIncomplete = !currentPassword || !newPassword || !repeatNewPassword

  const onSubmit: SubmitHandler<ChangePasswordInput> = (data) => changePassword(data)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="change-password-title"
      className="w-full h-full flex flex-col bg-white sm:max-w-[420px] sm:h-fit sm:rounded-4xl"
    >
      <div className="w-full p-6">
        <ModalButtonBack />
      </div>

      <div className="px-8 flex flex-col gap-10 pb-8">
        <div className="flex flex-col gap-2">
          <h2 id="change-password-title" className="text-2xl text-main-black font-medium leading-none">
            Utwórz nowe hasło
          </h2>
          <p className="text-sm text-main-black leading-5 font-light">
            Hasło musi mieć co najmniej 8 znaków, jedną wielką literę i jedną cyfrę.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-6">
          {PASSWORD_FIELDS.map((field) => (
            <div key={field.id} className="flex flex-col gap-2.5">
              <FormLabel htmlFor={field.id} labelText={field.label} />
              <FormInput id={field.id} type="password" autoComplete={field.autoComplete} {...register(field.id)} />
              <FormError error={errors[field.id]?.message} />
            </div>
          ))}

          <DashboardProfileModalSubmitButton isPending={isLoading} disabled={isIncomplete} />
        </form>
      </div>
    </div>
  )
}