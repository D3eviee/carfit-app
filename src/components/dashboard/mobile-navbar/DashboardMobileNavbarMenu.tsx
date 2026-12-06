'use client'

import { usePathname } from "next/navigation"
import { useMobileNavigationStore } from "@/lib/store"
import { ButtonClose } from "@/components/buttons/ButtonClose"
import { DASHBOARD_MOBILE_ROUTES, isRouteActive } from "@/components/dashboard/sidebar/sidebar-routes"
import { DashboardMobileNavbarMenuItem } from "./DashboardMobileNavbarMenuItem"
import { DashboardMobileNavbarMenuLogoutButton } from "./DashboardMobileNavbarMenuLogoutButton"

export const DashboardMobileNavbarMenu = () => {
  const pathname = usePathname()
  const closeMenu = useMobileNavigationStore((store) => store.closeMenu)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="h-svh w-full absolute top-0 left-0 flex flex-col gap-2 bg-white"
    >
      <div className="w-full flex justify-end px-4 py-2">
        <ButtonClose onCloseFn={closeMenu} />
      </div>

      <nav aria-label="Panel" className="flex flex-col gap-2 px-3">
        {DASHBOARD_MOBILE_ROUTES.map((route) => (
          <DashboardMobileNavbarMenuItem
            key={route.href}
            label={route.label}
            href={route.href}
            isActive={isRouteActive(pathname, route.href)}
            onNavigate={closeMenu}
          />
        ))}
      </nav>

      <div className="w-full absolute flex flex-col px-4 bottom-3">
        <DashboardMobileNavbarMenuLogoutButton />
      </div>
    </div>
  )
}