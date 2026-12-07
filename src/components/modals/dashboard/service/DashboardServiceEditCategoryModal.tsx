'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryName, categoryNameSchema } from "@/lib/schema"
import { useEditServiceCategory } from "@/lib/hooks/dashboard/useEditServiceCategory"
import { Spinner } from "@/components/spinner"
import { FormError } from "@/components/forms/FormError"
import { FormLabel } from "@/components/forms/FormLabel"
import { FormInput } from "@/components/forms/FormInput"
import { ExitModalButton } from "../../exit-modal-button"

type DashboardServiecsEditCategoryModalProps = {
  categoryId: string
  categoryName: string
}

export const DashboardServiecsEditCategoryModal = ({ categoryId, categoryName }: DashboardServiecsEditCategoryModalProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<CategoryName>({
    resolver: zodResolver(categoryNameSchema),
    defaultValues: { categoryName },
  })

  const { mutate: saveName, isPending } = useEditServiceCategory(categoryId)
  const isUnchanged = watch("categoryName")?.trim() === categoryName

  return (
    <div role="dialog" aria-modal="true" aria-label="Zmień nazwę kategorii" className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pt-8 pb-4 bg-[#FFF] rounded-4xl text-black space-y-5">
      <form noValidate onSubmit={handleSubmit((data) => saveName(data.categoryName))} className="flex flex-col gap-5">
        <div className="w-full flex flex-col gap-1">
          <FormLabel htmlFor="categoryName" labelText="Nazwa kategorii" />
          <FormInput id="categoryName" type="text" {...register("categoryName")} />
          <FormError error={errors.categoryName?.message} />
        </div>

        <div className="w-full flex flex-row gap-2.5">
          <ExitModalButton />
          <button
            type="submit"
            disabled={isPending || isUnchanged}
            aria-busy={isPending}
            className="w-full flex text-center justify-center py-2.5 bg-main-black rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#222] active:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? <Spinner color="#FFF" /> : <span className="text-[#FFF]">Zapisz</span>}
          </button>
        </div>
      </form>
    </div>
  )
}