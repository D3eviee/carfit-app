import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBusinessOnboardingStore, useToastStore } from "@/lib/store";
import { FormError } from "../../forms/FormError";
import { businessOnboardingEmailSchema, BusinessOnboardingEmailSchema } from "@/lib/schema";
import { AuthFormLabel } from "../AuthFormLabel";
import { AuthFormInput } from "../AuthFormInput";
import { isBusinessEmailAvailable } from "@/actions/auth/business/onboarding/actions";
import { AuthSubmitButton } from "../AuthSubmitButton";
import { AuthSwitchLink } from "../AuthSwitchLink";

export const BusinessOnboardingEmail = ({ onNextStepFn }: { onNextStepFn: () => void }) => {
  const showToast = useToastStore((store) => store.showToast)
  const setBusinessOnboardingData = useBusinessOnboardingStore((store) => store.setBusinessOnboardingData)

  //DEFINING USEFORM HOOK
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<BusinessOnboardingEmailSchema>({
    resolver: zodResolver(businessOnboardingEmailSchema),
    // Read once – the form owns the values from here on
    defaultValues: (() => {
      const { email, password, repeatedPassword } = useBusinessOnboardingStore.getState()
      return { email: email ?? "", password: password ?? "", repeatedPassword: repeatedPassword ?? "" }
    })(),
  })
  
  const submitEmailForm = async (data: BusinessOnboardingEmailSchema) => {
    try {
      const result = await isBusinessEmailAvailable(data.email)
      if (!result.isAvailable) {
        showToast(result.message ?? "Wystąpił problem podczas rejestracji", "error")
        return
      }
      setBusinessOnboardingData(data)
      onNextStepFn()
    } catch {
      showToast("Nie udało się połączyć z serwerem. Spróbuj ponownie", "error")
    }
  }

  return (
    <div className="w-full flex flex-col gap-10">
      <form noValidate onSubmit={handleSubmit(submitEmailForm)} className="flex flex-col gap-8">
        <div className="flex flex-col gap-6">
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

          <div className="flex flex-col gap-2.5">
            <AuthFormLabel htmlFor="repeatedPassword" labelText="Powtórz hasło" />
            <AuthFormInput id="repeatedPassword" type="password" autoComplete="new-password" {...register("repeatedPassword")} />
            <FormError error={errors.repeatedPassword?.message} />
          </div>
        </div>

        <AuthSubmitButton label="Dalej" isLoading={isSubmitting} />
      </form>
      
      <AuthSwitchLink question="Masz już konto?" href="/business/sign-in" label="Zaloguj" />
    </div>
  )
}