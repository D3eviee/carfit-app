'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddService, addServiceSchema, SERVICE_DESCRIPTION_MAX, SERVICE_NAME_MAX } from "@/lib/schema"
import { ServicesCategory } from "@/lib/types"
import { DURATION_OPTIONS } from "@/lib/constants/services"
import { cn } from "@/utils"
import { Spinner } from "@/components/spinner"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { ExitModalButton } from "../../exit-modal-button"

const fieldClass = "w-full bg-[#F6F7FB] px-2 text-base text-[#191919] rounded-lg border outline-none border-transparent focus:border-[#CCC]"

type ServiceFormProps = {
  ariaLabel: string
  categories: ServicesCategory[]
  defaultValues: AddService
  onSubmit: (data: AddService) => void
  isPending: boolean
  submitLabel: string
  submitClassName: string
}

export const DashboardServicesForm = ({ ariaLabel, categories, defaultValues, onSubmit, isPending, submitLabel, submitClassName }: ServiceFormProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<AddService>({
    resolver: zodResolver(addServiceSchema),
    defaultValues,
  })

  const [name, description] = watch(["name", "description"])

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="w-[min(480px,calc(100vw-32px))] flex flex-col px-4 pt-8 pb-4 bg-[#FFF] rounded-4xl"
    >
      <div className="w-full pb-8 flex flex-col gap-6">
        {/* NAME */}
        <div className="w-full flex flex-col gap-2.5">
          <div className="flex flex-row justify-between items-end">
            <FormLabel htmlFor="name" labelText="Nazwa usługi" />
            <p className="text-[10px] text-[#999] font-normal mt-1.5">{name?.length ?? 0} / {SERVICE_NAME_MAX}</p>
          </div>
          <FormInput type="text" id="name" maxLength={SERVICE_NAME_MAX} {...register("name")} />
          <FormError error={errors.name?.message} />
        </div>

        {/* DESCRIPTION */}
        <div className="w-full flex flex-col gap-2.5">
          <div className="flex flex-row justify-between items-end">
            <FormLabel htmlFor="description" labelText="Opis usługi" />
            <p className="text-[10px] text-[#999] font-normal mt-1.5">{description?.length ?? 0} / {SERVICE_DESCRIPTION_MAX}</p>
          </div>
          <textarea id="description" rows={5} maxLength={SERVICE_DESCRIPTION_MAX} className={cn(fieldClass, "py-1.5")} {...register("description")} />
          <FormError error={errors.description?.message} />
        </div>

        {/* CATEGORY */}
        <div className="flex flex-col gap-2.5">
          <FormLabel htmlFor="categoryId" labelText="Kategoria" />
          <select id="categoryId" className={cn(fieldClass, "py-2")} {...register("categoryId")}>
            <option value="" disabled hidden>Wybierz kategorię</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          <FormError error={errors.categoryId?.message} />
        </div>

        {/* PRICE AND DURATION */}
        <div className="w-full flex flex-row gap-6">
          <div className="w-1/2 flex flex-col gap-2.5">
            <FormLabel htmlFor="price" labelText="Cena" />
            <div className="relative box-border">
              <input id="price" type="text" inputMode="decimal" className={cn(fieldClass, "py-2")} {...register("price")} />
              <div aria-hidden className="h-[85%] absolute right-1 top-1 flex items-center px-2 leading-none text-[#363638]">PLN</div>
            </div>
            <FormError error={errors.price?.message} />
          </div>

          <div className="w-1/2 flex flex-col gap-2.5">
            <FormLabel htmlFor="duration" labelText="Czas trwania" />
            <select id="duration" className={cn(fieldClass, "py-2")} {...register("duration", { valueAsNumber: true })}>
              {DURATION_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <FormError error={errors.duration?.message} />
          </div>
        </div>
      </div>

      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className={cn("w-full flex text-center justify-center py-2.5 text-white rounded-2xl shadow-bnw-y-small hover:cursor-pointer disabled:cursor-not-allowed", submitClassName)}
        >
          {isPending ? <Spinner color="#FFF" /> : submitLabel}
        </button>
      </div>
    </form>
  )
}