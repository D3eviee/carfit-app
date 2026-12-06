import { businessOnboardingAddressSchema, BusinessOnboardingAddressSchema } from '@/lib/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useBusinessOnboardingStore } from '@/lib/store';
import { AuthSubmitButton } from '../AuthSubmitButton';
import { FormError } from '@/components/forms/FormError';
import { AuthFormLabel } from '../AuthFormLabel';
import { AuthFormInput } from '../AuthFormInput';

// "12345" → "12-345"; adds the dash after 2 digits while typing, not while deleting
const formatZipcodeInput = (value: string, isDeleting: boolean) => {
  const digits = value.replace(/\D/g, "").slice(0, 5)
  if (digits.length > 2) return `${digits.slice(0, 2)}-${digits.slice(2)}`
  if (digits.length === 2 && !isDeleting) return `${digits}-`
  return digits
}

const TEXT_FIELDS = [
  { id: "businessTown", label: "Miasto", autoComplete: "address-level2" },
  { id: "businessDistrict", label: "Dzielnica", autoComplete: "address-level3" },
] as const

export const BusinessOnboardingAdress = ({ onNextStepFn }: { onNextStepFn: () => void }) => {
  const setBusinessOnboardingData = useBusinessOnboardingStore((store) => store.setBusinessOnboardingData)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<BusinessOnboardingAddressSchema>({
    resolver: zodResolver(businessOnboardingAddressSchema),
    defaultValues: (() => {
      const { businessTown, businessDistrict, businessZipcode, businessStreet } = useBusinessOnboardingStore.getState()
      return {
        businessTown: businessTown ?? "",
        businessDistrict: businessDistrict ?? "",
        businessZipcode: businessZipcode ?? "",
        businessStreet: businessStreet ?? "",
      }
    })(),
  })

  const zipcodeField = register("businessZipcode")

  const submitAddressForm = (data: BusinessOnboardingAddressSchema) => {
    setBusinessOnboardingData(data)
    onNextStepFn()
  }

  return(
    <form noValidate onSubmit={handleSubmit(submitAddressForm)} className="w-full flex flex-col gap-6">
      {TEXT_FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-2.5">
          <AuthFormLabel htmlFor={field.id} labelText={field.label} />
          <AuthFormInput id={field.id} type="text" autoComplete={field.autoComplete} {...register(field.id)} />
          <FormError error={errors[field.id]?.message} />
        </div>
      ))}

      <div className="flex flex-col gap-2.5">
        <AuthFormLabel htmlFor="businessZipcode" labelText="Kod pocztowy" />
        <AuthFormInput
          id="businessZipcode"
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
        <FormError error={errors.businessZipcode?.message} />
      </div>

      <div className="flex flex-col gap-2.5">
        <AuthFormLabel htmlFor="businessStreet" labelText="Ulica" />
        <AuthFormInput id="businessStreet" type="text" autoComplete="address-line1" {...register("businessStreet")} />
        <FormError error={errors.businessStreet?.message} />
      </div>

      <AuthSubmitButton label="Dalej" isLoading={isSubmitting} />
    </form>
  )
}