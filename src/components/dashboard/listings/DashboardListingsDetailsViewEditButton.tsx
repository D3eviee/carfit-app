'use client'
import { useActiveListingStore } from "@/lib/store"

export const DashboardListingsDetailsViewEditButton = () => {
  const setIsEditing = useActiveListingStore((store) => store.setIsEditing)

  return (
    <button
      type="button"
      onClick={() => setIsEditing(true)}
      className="w-full text-center text-middle py-1.5 bg-main-black text-[#FFF] rounded-xl hover:cursor-pointer hover:bg-[#333] active:scale-[0.99]"
    >
      Edytuj
    </button>
  )
}