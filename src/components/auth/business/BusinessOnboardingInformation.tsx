import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { businessOnboardingInformationSchema, BusinessOnboardingInformationSchema, businessOnboardingSchema } from "@/lib/schema";
import { useBusinessOnboardingStore, useToastStore } from "@/lib/store";
import { AuthSubmitButton } from "../AuthSubmitButton";
import { FormError } from "@/components/forms/FormError";
import { AuthFormLabel } from "../AuthFormLabel";
import { AuthFormInput } from "../AuthFormInput";
import { formatPhoneInput } from "@/utils";
import { isBusinessPhoneAvailable } from "@/actions/auth/business/onboarding/actions";

export const BusinessOnboardingInformation = ({ onNextStepFn }: { onNextStepFn: () => void }) => {
  const showToast = useToastStore((store) => store.showToast)
  const setBusinessOnboardingData = useBusinessOnboardingStore((store) => store.setBusinessOnboardingData)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<BusinessOnboardingInformationSchema>({
    resolver: zodResolver(businessOnboardingInformationSchema),
    defaultValues: (() => {
      const { businessName, businessOwner, businessPhone } = useBusinessOnboardingStore.getState()
      return {
        businessName: businessName ?? "",
        businessOwner: businessOwner ?? "",
        businessPhone: formatPhoneInput(businessPhone ?? ""),
      }
    })(),
  })

  const phoneField = register("businessPhone")    
  
  // HANDLING DATA AND MOVING TO NEXT STEP
  const submitInformationForm = async (data: BusinessOnboardingInformationSchema) => {
    try {
      const result = await isBusinessPhoneAvailable(data.businessPhone)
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
    <form noValidate onSubmit={handleSubmit(submitInformationForm)} className="w-full flex flex-col gap-6">
      <div className="flex flex-col gap-2.5">
        <AuthFormLabel htmlFor="businessName" labelText="Nazwa serwisu" />
        <AuthFormInput id="businessName" type="text" autoComplete="organization" {...register("businessName")} />
        <FormError error={errors.businessName?.message} />
      </div>

      <div className="flex flex-col gap-2.5">
        <AuthFormLabel htmlFor="businessPhone" labelText="Numer telefonu serwisu" />
        <AuthFormInput
          id="businessPhone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          {...phoneField}
          onChange={(e) => {
            // Format first, THEN let react-hook-form read the value
            e.target.value = formatPhoneInput(e.target.value)
            phoneField.onChange(e)
          }}
        />
        <FormError error={errors.businessPhone?.message} />
      </div>

      <div className="flex flex-col gap-2.5">
        <AuthFormLabel htmlFor="businessOwner" labelText="Imię i nazwisko właściciela" />
        <AuthFormInput id="businessOwner" type="text" autoComplete="name" {...register("businessOwner")} />
        <FormError error={errors.businessOwner?.message} />
      </div>

      <AuthSubmitButton label="Dalej" isLoading={isSubmitting} />
    </form>

  );
}