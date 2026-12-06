import { Book, Calendar, HelpCircle, Home, Settings, Store, User, Wrench } from "lucide-react"
import type { ReactNode } from "react"

export type SidebarRoute = { href: string; label: string; icon: ReactNode }

export const DASHBOARD_PAGES: SidebarRoute[] = [
  { href: "/dashboard", label: "Home", icon: <Home /> },
  { href: "/dashboard/calendar", label: "Kalendarz", icon: <Calendar /> },
  { href: "/dashboard/appointments", label: "Wizyty", icon: <Book /> },
  { href: "/dashboard/services", label: "Usługi", icon: <Wrench /> },
  { href: "/dashboard/listings", label: "Ogłoszenia", icon: <Store /> },
]

export const DASHBOARD_OPTIONS: SidebarRoute[] = [
  { href: "/dashboard/settings", label: "Ustawienia", icon: <Settings /> },
  { href: "/dashboard/support", label: "Pomoc", icon: <HelpCircle /> },
]

export const DASHBOARD_PROFILE: SidebarRoute = {
  href: "/dashboard/profile",
  label: "Profil",
  icon: <User />,
}

// Mobile menu: all pages in one list
export const DASHBOARD_MOBILE_ROUTES: SidebarRoute[] = [...DASHBOARD_PAGES, ...DASHBOARD_OPTIONS, DASHBOARD_PROFILE]

// "/dashboard" only on its own page, the others also on their sub-pages
export const isRouteActive = (pathname: string, href: string) =>
  href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)