'use client'
import { useState } from "react"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { MIN_GALLERY_IMAGES, MIN_SERVICES } from "@/lib/constants/visibility"
import { useSettingsVisibilityCheck } from "@/lib/hooks/dashboard/useSettingsVisibiltyCheck"
import { DashboardSettingsVisibilityToggle } from "@/components/dashboard/settings/visibility/DashboardSettingsVisibilityToggle"
import { DashboardSettingsVisibilityRequirements } from "@/components/dashboard/settings/visibility/DashboardSettingsVisibilityRequirements"
import { DashboardSettingsBreadcrumb } from "@/components/dashboard/settings/DashboardSettingsBreadcrumb"
import { DashboardSettingsSideMenu } from "@/components/dashboard/settings/DashboardSettingsSideMenu"
import { SettingsPageHeader } from "@/components/dashboard/settings/SettingsPageHeader"

const PAGES = [{ title: "Szczegóły", view: "visibility" }]

export default function VisibilitySettingsPage() {
  const [openView, setOpenView] = useState("visibility")
  const { data, status } = useSettingsVisibilityCheck()

  if (status === "pending") return <Spinner color="#000" />
  if (status === "error") return <Error />

  const { imageCount, serviceCount, isPublic } = data
  const meetsRequirements = imageCount >= MIN_GALLERY_IMAGES && serviceCount >= MIN_SERVICES
  // Switching OFF is always allowed – only publishing needs the setup
  const isToggleDisabled = !isPublic && !meetsRequirements

  return (
    <div className="flex flex-col gap-5">
      <DashboardSettingsBreadcrumb parentPage="Ustawienia" thisPage="Widoczność" />
      <div className="w-full flex flex-col gap-8 md:flex-row">
        <DashboardSettingsSideMenu changeViewFn={setOpenView} openView={openView} pages={PAGES} />
        <div className="w-full flex flex-col gap-5 lg:max-w-1/2">
          <SettingsPageHeader title="Ustawienia widoczności" description="Pozwól klientom na znalezienie swojego serwisu." />
          <div className="w-full bg-white flex flex-col gap-10 p-6 border-[0.5px] border-[#D4D4D4] shadow-lg rounded-2xl">
            <DashboardSettingsVisibilityRequirements imageCount={imageCount} serviceCount={serviceCount} />

            <div className="flex flex-row gap-5 px-3">
              <p id="publish-label" className="text-base text-main-black">Publikuj</p>
              <DashboardSettingsVisibilityToggle isDisabled={isToggleDisabled} isPublic={isPublic} labelledBy="publish-label" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}