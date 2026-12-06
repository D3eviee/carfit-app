'use client'
import { createClientProfile } from "@/actions/auth/client/onboarding/actions"
import { ClientOnboardingData, clientOnboardingData } from "@/lib/schema"
import { useToastStore } from "@/lib/store"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { FormHeader } from "../FormHeader"
import { AuthFormLabel } from "../AuthFormLabel"
import { AuthFormInput } from "../AuthFormInput"
import { FormError } from "@/components/forms/FormError"
import { formatPhoneInput } from "@/utils"
import { AuthSubmitButton } from "../AuthSubmitButton"
import { ClientOnboardingPolicy } from "./ClientOnboardingPolicy"

export const ClientOnboardingForm = () => {
  const router = useRouter()
  const showToast = useToastStore((store) => store.showToast)
  const [error, setError] = useState("")

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ClientOnboardingData>({
    resolver: zodResolver(clientOnboardingData),
    defaultValues: { name: "", email: "", phone: "", password: "" },
  })

  const phoneField = register("phone")

  const onSubmit = async (data: ClientOnboardingData) => {
    setError("")

    try {
      const response = await createClientProfile(data)
      if (!response.success) {
        setError(response.message)
        return
      }

      showToast(response.message, "success")
      router.replace("/")
      router.refresh()
    } catch {
      setError("Nie udało się połączyć z serwerem. Spróbuj ponownie")
    }
  }

  return (
    <div className="w-full flex flex-col items-center justify-center px-8 gap-10 sm:w-[420px] sm:px-10 sm:ring-[0.5px] sm:ring-[#D4D4D4] sm:py-13 sm:rounded-4xl sm:shadow-lg">
      <FormHeader title="Witamy w CarFit" subtitle="Załóż konto i korzystaj z łatwych rezerwacji" />

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="name" labelText="Imię i nazwisko" />
            <AuthFormInput id="name" type="text" autoComplete="name" {...register("name")} />
            <FormError error={errors.name?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="phone" labelText="Numer telefonu" />
            <AuthFormInput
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

          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="email" labelText="Email" />
            <AuthFormInput id="email" type="email" autoComplete="email" {...register("email")} />
            <FormError error={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="password" labelText="Hasło" />
            <AuthFormInput id="password" type="password" autoComplete="new-password" {...register("password")} />
            <FormError error={errors.password?.message} />
          </div>

          <FormError error={error} />
        </div>

        <AuthSubmitButton label="Utwórz konto" isLoading={isSubmitting} />

        <ClientOnboardingPolicy />
      </form>
    </div>
  )
}