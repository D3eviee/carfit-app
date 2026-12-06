'use client'
import { DASHBOARD_PAGES, isRouteActive } from "./sidebar-routes"
import { SidebarLink } from "./SidebarLink"

export const SidebarNavigationSubpages = ({ activePage }: { activePage: string }) => {
  return (
    <nav aria-label="Panel" className="flex flex-col gap-2.5">
      {DASHBOARD_PAGES.map((route) => (
        <SidebarLink key={route.href} {...route} tone="primary" isActive={isRouteActive(activePage, route.href)} />
      ))}
    </nav>
  )
}