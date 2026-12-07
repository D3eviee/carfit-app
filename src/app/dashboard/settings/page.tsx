import { Building2, Clock, Eye, Images } from "lucide-react"
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader"
import { DashboardSettingsGridItem } from "@/components/dashboard/settings/DashboardSettingsGridItem"

const SETTINGS_SECTIONS = [
  {
    title: "Widoczność",
    description: "Pozwól klientom na znalezienie swojego serwisu",
    href: "/dashboard/settings/visibility",
    icon: <Eye />,
  },
  {
    title: "Biznes",
    description: "Zarządzaj szczegółami dotyczącymi swojej firmy",
    href: "/dashboard/settings/business",
    icon: <Building2 />,
  },
  {
    title: "Dni pracy",
    description: "Zarządzaj dniami i godzinami działania biznesu",
    href: "/dashboard/settings/working-days",
    icon: <Clock />,
  },
  {
    title: "Galeria",
    description: "Zarządzaj zdjęciami na swojej stronie",
    href: "/dashboard/settings/gallery",
    icon: <Images />,
  },
]

export default function DashboardSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <DashboardPageHeader
        title="Ustawienia"
        subtitle="Zarządzaj informacjami o swojej firmie, konfiguruj opcje marketingowe, kalendarz, zarządzaj uprawnieniami pracowników"
      />

      <div className="w-full grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:gap-8 lg:w-4/5">
        {SETTINGS_SECTIONS.map((section) => (
          <DashboardSettingsGridItem key={section.href} {...section} />
        ))}
      </div>
    </div>
  )
}