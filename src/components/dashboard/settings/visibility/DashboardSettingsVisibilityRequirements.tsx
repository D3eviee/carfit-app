import Link from "next/link"
import { Check, X } from "lucide-react"
import { cn } from "@/utils"
import { MIN_GALLERY_IMAGES, MIN_SERVICES } from "@/lib/constants/visibility"

type RequirementProps = {
  label: string
  current: number
  required: number
  href: string
  linkLabel: string
}

const Requirement = ({ label, current, required, href, linkLabel }: RequirementProps) => {
  const isMet = current >= required

  return (
    <li className="flex flex-row justify-between items-center">
      <div className="flex flex-row gap-2">
        {isMet ? <Check color="green" strokeWidth={3} aria-hidden /> : <X color="#FF383C" strokeWidth={3} aria-hidden />}
        <p className={cn("text-base font-medium", isMet ? "text-green-800" : "text-[#FF383C]")}>
          {label} {current}/{required}
          <span className="sr-only">{isMet ? " – spełnione" : " – niespełnione"}</span>
        </p>
      </div>
      <Link href={href} className="w-fit px-3 py-1 rounded-lg hover:bg-[#F2F2F7] active:scale-105 hover:cursor-pointer text-xs text-[#242426] font-medium">
        {linkLabel}
      </Link>
    </li>
  )
}

export const DashboardSettingsVisibilityRequirements = ({ imageCount, serviceCount }: { imageCount: number; serviceCount: number }) => {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-base text-main-black">
        Z myślą o zapewnieniu państwa klientom jak najlepszej usługi rezerwacji, w celu udostępnienia biznesu zakończona musi
        zostać podstawowa konfiguracja konta:
      </p>
      <ul className="flex flex-col gap-3 px-2">
        <Requirement
          label="Ilość zdjęć w galerii"
          current={imageCount}
          required={MIN_GALLERY_IMAGES}
          href="/dashboard/settings/gallery"
          linkLabel="Zarządzaj galerią"
        />
        <Requirement
          label="Ilość dodanych usług"
          current={serviceCount}
          required={MIN_SERVICES}
          href="/dashboard/services"
          linkLabel="Dodaj usługi"
        />
      </ul>
    </div>
  )
}