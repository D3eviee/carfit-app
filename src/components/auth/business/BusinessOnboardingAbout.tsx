import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { businessOnboardingAboutSchema, BusinessOnboardingAboutSchema } from "@/lib/schema"
import { useBusinessOnboardingStore } from "@/lib/store"
import { FormError } from "@/components/forms/FormError"
import { AuthFormTextarea } from "../AuthFormInput"
import { AuthSubmitButton } from "../AuthSubmitButton"

const MAX_DESCRIPTION = 400

export const BusinessOnboardingAbout = ({ onNextStepFn }: { onNextStepFn: () => void }) => {
  const setBusinessOnboardingData = useBusinessOnboardingStore((store) => store.setBusinessOnboardingData)
  
  //DEFINING USEFORM HOOK
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<BusinessOnboardingAboutSchema>({
    resolver: zodResolver(businessOnboardingAboutSchema),
    defaultValues: {
      businessDescription: useBusinessOnboardingStore.getState().businessDescription ?? "",
    },
  })
  const descriptionLength = (watch("businessDescription") ?? "").length

  const submitAboutForm = (data: BusinessOnboardingAboutSchema) => {
    setBusinessOnboardingData(data)
    onNextStepFn()
  }

  return(
    <form noValidate onSubmit={handleSubmit(submitAboutForm)} className="w-full flex flex-col gap-6">
      <div className="w-full flex flex-col gap-2.5">
        <div className="flex flex-row justify-end items-baseline">
          <p className="text-xs text-[#8A8A8A] pr-1"> {descriptionLength}/{MAX_DESCRIPTION}</p>
        </div>
        <AuthFormTextarea
          id="businessDescription"
          rows={10}
          maxLength={MAX_DESCRIPTION}
          placeholder="Opowiedz nam o sobie"
          aria-label="Opis biznesu"
          {...register("businessDescription")}
        />
        <FormError error={errors.businessDescription?.message} />
      </div>
      <AuthSubmitButton label="Dalej" isLoading={isSubmitting} />
    </form> 
  )
}