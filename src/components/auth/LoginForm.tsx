'use client'
import { useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginDataSchema, LoginDataSchema } from "@/lib/schema"
import { useToastStore } from "@/lib/store"
import { FormHeader } from "@/components/auth/FormHeader"
import { FormError } from "@/components/forms/FormError"
import { AuthFormLabel } from "./AuthFormLabel"
import { AuthFormInput } from "./AuthFormInput"
import { AuthSubmitButton } from "./AuthSubmitButton"

type LoginFormProps = {
  subtitle: string
  signIn: (data: LoginDataSchema) => Promise<{ success: boolean; message: string }>
  redirectTo: string
  footer: ReactNode
}

export const LoginForm = ({ subtitle, signIn, redirectTo, footer }: LoginFormProps) => {
  const router = useRouter()
  const showToast = useToastStore((store) => store.showToast)
  const [error, setError] = useState("")

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginDataSchema>({
    resolver: zodResolver(loginDataSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = async (data: LoginDataSchema) => {
    setError("")

    try {
      const response = await signIn(data)
      if (!response.success) {
        setError(response.message)
        return
      }

      showToast(response.message, "success")
      router.replace(redirectTo)
      router.refresh()
    } catch {
      setError("Nie udało się połączyć z serwerem. Spróbuj ponownie")
    }
  }

  return (
    <div className="w-full flex flex-col items-center justify-center px-8 gap-10 sm:w-[420px] sm:px-10 sm:ring-[0.5px] sm:ring-[#D4D4D4] sm:py-13 sm:rounded-4xl sm:shadow-lg">
      <FormHeader title="CarFit" subtitle={subtitle} />

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="email" labelText="Email" />
            <AuthFormInput id="email" type="email" autoComplete="email" {...register("email")} />
            <FormError error={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="password" labelText="Hasło" />
            <AuthFormInput id="password" type="password" autoComplete="current-password" {...register("password")} />
            <FormError error={errors.password?.message} />
          </div>

          <FormError error={error} />
        </div>

        <AuthSubmitButton label="Zaloguj" isLoading={isSubmitting} />

        {footer}
      </form>
    </div>
  )
}