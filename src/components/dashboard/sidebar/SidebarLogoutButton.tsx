'use client'

import { LogOut } from "lucide-react"
import { cn } from "@/utils"
import { useDashboardSidebar, useModalStore } from "@/lib/store"
import { LogoutModal } from "@/components/modals/LogoutModal"

export const SidebarLogoutButton = () => {
  const openModal = useModalStore((store) => store.openModal)
  const isMenuOpen = useDashboardSidebar((store) => store.isMenuOpen)

  return (
    <button
      type="button"
      onClick={() => openModal(<LogoutModal />)}
      aria-label={isMenuOpen ? undefined : "Wyloguj"}
      title={isMenuOpen ? undefined : "Wyloguj"}
      className={cn(
        "w-full py-1 px-2 flex flex-row items-center gap-2 rounded-lg hover:cursor-pointer hover:bg-[#F2F2F2] active:scale-95",
        isMenuOpen ? "justify-start" : "justify-center"
      )}
    >
      <LogOut size={18} strokeWidth={1.5} className="text-[#FF383C]" aria-hidden />
      {isMenuOpen && <span className="text-sm text-[#FF383C]">Wyloguj</span>}
    </button>
  )
}