'use client'
import { SidebarLogoutButton } from "./SidebarLogoutButton"
import { DASHBOARD_OPTIONS, isRouteActive } from "./sidebar-routes"
import { SidebarLink } from "./SidebarLink"

export const SidebarNavigationOptions = ({ activePage }: { activePage: string }) => {
  return (
    <div className="w-full flex flex-col gap-2.5">
      {DASHBOARD_OPTIONS.map((route) => (
        <SidebarLink key={route.href} {...route} tone="secondary" isActive={isRouteActive(activePage, route.href)} />
      ))}
      <SidebarLogoutButton />
    </div>
  )
}