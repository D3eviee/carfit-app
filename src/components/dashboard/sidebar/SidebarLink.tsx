'use client'
import Link from "next/link"
import { cn } from "@/utils"
import { useDashboardSidebar } from "@/lib/store"
import type { SidebarRoute } from "./sidebar-routes"

const COLORS = {
  primary: { idle: "text-[#6C6C6C]", active: "text-[#121212]" },
  secondary: { idle: "text-[#7B7C7E]", active: "text-[#36373A]" },
}

type SidebarLinkProps = SidebarRoute & {
  isActive: boolean
  tone: keyof typeof COLORS
}

export const SidebarLink = ({ href, label, icon, isActive, tone }: SidebarLinkProps) => {
  const isMenuOpen = useDashboardSidebar((store) => store.isMenuOpen)
  const color = isActive ? COLORS[tone].active : COLORS[tone].idle

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      aria-label={isMenuOpen ? undefined : label}
      title={isMenuOpen ? undefined : label}
      className={cn(
        "w-full py-1.5 px-2 flex flex-row items-center gap-2 rounded-lg hover:bg-[#F2F2F2] active:scale-95",
        isActive && "bg-[#FFF] ring-[0.5px] ring-[#DFDFE1] shadow-md hover:bg-[#FFF]",
        isMenuOpen ? "justify-start" : "justify-center"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex",
          color,
          isMenuOpen ? "[&_svg]:size-[18px]" : "[&_svg]:size-5",
          isActive ? "[&_svg]:stroke-2" : "[&_svg]:stroke-[1.5]"
        )}
      >
        {icon}
      </span>
      {isMenuOpen && <span className={cn("text-sm", color, isActive && "font-medium")}>{label}</span>}
    </Link>
  )
}