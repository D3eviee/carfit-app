'use client'
import { Spinner } from "@/components/spinner"
import { ExitModalButton } from "../../ExitModalButton"
import { useDeleteClientAccount } from "@/lib/hooks/client/profile/useClientDeleteAccount"

export const ProfileAccountDeleteModal = () => {
  const { mutate: deleteAccount, isPending } = useDeleteClientAccount()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-account-title"
      aria-describedby="delete-account-description"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <div className="flex flex-col gap-2.5 px-2">
        <h2 id="delete-account-title" className="text-main-black text-middle leading-none font-semibold">Czy na pewno chcesz usunąć konto?</h2>
        <p id="delete-account-description" className="text-main-black text-sm leading-none">Czynność ta jest nieodwracalna.</p>
      </div>
      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="button"
          onClick={() => deleteAccount()}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-xs transition duration-75 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <p className="text-[#FFF]">Usuń</p>}
        </button>
      </div>
    </div>
  )
}