import Link from "next/link"
import type { ReactNode } from "react"

type SettingGridItemProps = {
  title: string
  description: string
  href: string
  icon: ReactNode
}

export const DashboardSettingsGridItem = ({ title, description, href, icon }: SettingGridItemProps) => {
  return (
    <Link
      href={href}
      className="w-full flex flex-row items-center h-24 bg-[#FFF] border-[0.5px] border-[#D4D4D4] shadow-sm p-4 rounded-3xl hover:cursor-pointer hover:bg-[#F2F2F2] active:scale-xs"
    >
      <span aria-hidden className="w-1/7 flex text-[#2B2B2B] [&_svg]:size-[35px] [&_svg]:stroke-[1.25]">
        {icon}
      </span>
      <span className="flex flex-col gap-0.5 px-3 w-full">
        <span className="text-main-black font-medium tracking-tight">{title}</span>
        <span className="text-main-black font-normal text-small leading-4.5 text-pretty">{description}</span>
      </span>
    </Link>
  )
}