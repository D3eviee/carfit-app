'use client'

import { Spinner } from "@/components/spinner"
import { useDeleteServiceCategory } from "@/lib/hooks/dashboard/useDeleteServiceCategory"
import { ExitModalButton } from "../../exit-modal-button"

export const DashboardServicesDeleteCategoryModal = ({ categoryId }: { categoryId: string }) => {
  const { mutate: deleteCategory, isPending } = useDeleteServiceCategory()

  return (
    <div role="alertdialog" aria-modal="true" aria-labelledby="delete-category-title" className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl">
      <div className="flex flex-col gap-2.5 px-2">
        <p id="delete-category-title" className="text-main-black text-middle leading-none font-semibold">Czy na pewno usunąć kategorię?</p>
        <p className="text-main-black text-sm leading-tight">Wszystkie usługi w tej kategorii również zostaną usunięte. Czynność ta jest nieodwracalna.</p>
      </div>

      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="button"
          onClick={() => deleteCategory(categoryId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-105 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <span className="text-[#FFF]">Usuń</span>}
        </button>
      </div>
    </div>
  )
}