'use client'
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/utils"
import { useDashboardSidebar } from "@/lib/store"
import { useBusinessProfile } from "@/lib/hooks/dashboard/useBusinessProfile"
import { Error } from "../../error"
import { Spinner } from "../../spinner"
import defaultPicture from "@/../public/ananymous_image.jpg"

export const SidebarNavigationProfile = () => {
  const isMenuOpen = useDashboardSidebar((store) => store.isMenuOpen)
  const pathname = usePathname()
  const { data, status } = useBusinessProfile()

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <Link
      href="/dashboard/profile"
      aria-label={isMenuOpen ? undefined : `Profil: ${data.name}`}
      className={cn(
        "inset-shadow-glass w-full flex flex-row items-center p-2 gap-2 bg-[#F2F2F7] rounded-xl hover:cursor-pointer hover:bg-[#F9F9F9] active:scale-[0.98]",
        pathname === "/dashboard/profile" && "bg-white"
      )}
    >
      <div
        className={cn(
          "relative aspect-square rounded-full overflow-hidden ring-1 ring-white shrink-0",
          isMenuOpen ? "w-12" : "w-8 mx-auto"
        )}
      >
        <Image src={data.image || defaultPicture} alt="" fill sizes="48px" className="object-cover" />
      </div>
      {isMenuOpen && <p className="w-full text-small text-[#191919]">{data.name}</p>}
    </Link>
  )
}