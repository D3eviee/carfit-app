'use client'

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { useQueryClient } from "@tanstack/react-query"
import { useModalStore, useToastStore } from "@/lib/store"
import { deleteBusinessAccount } from "@/app/dashboard/profile/actions"
import { ExitModalButton } from "../../exit-modal-button"

export const DashboardProfileDeleteAccountModal = () => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [isPending, startTransition] = useTransition()
  const closeModal = useModalStore((store) => store.closeModal)
  const showToast = useToastStore((store) => store.showToast)

  const handleDeleteAccount = () => {
    startTransition(async () => {
      try {
        const result = await deleteBusinessAccount()
        if (!result.success) {
          showToast(result.message, "error")
          return
        }

        queryClient.clear()
        closeModal()
        router.replace("/")
        router.refresh()
        showToast(result.message, "success")
      } catch {
        showToast("Nie udało się połączyć z serwerem. Spróbuj ponownie", "error")
      }
    })
  }

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-account-title"
      aria-describedby="delete-account-description"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <div className="flex flex-col gap-2.5 px-2">
        <p id="delete-account-title" className="text-main-black text-middle leading-none font-semibold">
          Czy na pewno chcesz usunąć konto?
        </p>
        <p id="delete-account-description" className="text-main-black text-sm leading-5">
          Wraz z usunięciem konta wszystkie dane zostaną utracone. Czynność ta jest nieodwracalna.
        </p>
      </div>
      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="button"
          onClick={handleDeleteAccount}
          disabled={isPending}
          className="w-full text-center justify-center py-2.5 bg-[#F95A59] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-xs transition duration-75 disabled:opacity-60 text-[#FFF]"
        >
          {isPending ? "Usuwanie…" : "Usuń"}
        </button>
      </div>
    </div>
  )
}