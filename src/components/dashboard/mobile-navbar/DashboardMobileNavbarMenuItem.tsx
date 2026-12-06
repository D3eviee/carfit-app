'use client'

import Link from "next/link"
import { ChevronRight } from "lucide-react"

type DashboardMobileNavbarMenuItemProps = {
  label: string
  href: string
  isActive: boolean
  onNavigate: () => void
}

export const DashboardMobileNavbarMenuItem = ({ label, href, isActive, onNavigate }: DashboardMobileNavbarMenuItemProps) => {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className="w-full flex flex-row justify-between px-3 py-4.5 rounded-xl hover:cursor-pointer hover:bg-[#F2F2F7] active:scale-[0.98] active:bg-[#F2F2F7]"
    >
      <span className="text-base text-[#191919] font-medium">{label}</span>
      <ChevronRight strokeWidth={1.5} color="#191919" aria-hidden />
    </Link>
  )
}