'use client'

import { LogOut } from "lucide-react"
import { useModalStore } from "@/lib/store"
import { LogoutModal } from "@/components/modals/LogoutModal"

export const DashboardMobileNavbarMenuLogoutButton = () => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<LogoutModal />)}
      className="w-full flex flex-row justify-center items-center gap-2 py-2.5 bg-[#FF383C] rounded-xl hover:cursor-pointer hover:bg-[#EE272B]"
    >
      <span className="text-white">Wyloguj</span>
      <LogOut strokeWidth={2} size={22} color="white" aria-hidden />
    </button>
  )
}