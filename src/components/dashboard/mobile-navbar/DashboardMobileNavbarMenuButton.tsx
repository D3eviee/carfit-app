'use client'
import { useMobileNavigationStore } from "@/lib/store";
import { DashboardMobileNavbarMenu } from "./DashboardMobileNavbarMenu";

export const DashboardMobileNavbarMenuButton = () => {
  const openMenu = useMobileNavigationStore((store) => store.openMenu)

  return (
    <button  
      type="button"
      aria-label="Otwórz menu"
      onClick={() => openMenu(<DashboardMobileNavbarMenu />)}
      className="bg-linear-to-b from-[#313131] to-[#141414] text-white py-1 px-5 rounded-[4px] lg:hidden"
    >
      Menu
    </button>
  )
}