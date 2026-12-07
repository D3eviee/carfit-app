'use client'
import { useState } from "react"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardSettingsBusinessDetails } from "@/components/dashboard/settings/business/DashboardSettingsBusinessDetails"
import { DashboardSettingsBusinessLocation } from "@/components/dashboard/settings/business/DashboardSettingsBusinessLocation"
import { DashboardSettingsBusinessLinks } from "@/components/dashboard/settings/business/DashboardSettingsBusinessLinks"
import { useSettingsBusinessData } from "@/lib/hooks/dashboard/useSettingsBusinessData"
import { DashboardSettingsBreadcrumb } from "@/components/dashboard/settings/DashboardSettingsBreadcrumb"
import { DashboardSettingsSideMenu } from "@/components/dashboard/settings/DashboardSettingsSideMenu"
import { DashboardSettingsViewTitle } from "@/components/dashboard/settings/DashboardSettingsViewTitle"

const PAGES = [
  { title: "Szczegóły", view: "details" },
  { title: "Lokalizacja", view: "locations" },
  { title: "Linki", view: "links" },
]

export default function BusinessSettingsPage() {
  const [openView, setOpenView] = useState("details")
  const { data: settings, status } = useSettingsBusinessData()

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <div className="flex flex-col gap-5">
      <h1 className="sr-only">Ustawienia serwisu</h1>
      <DashboardSettingsBreadcrumb parentPage="Ustawienia" thisPage="Serwis" />
      <div className="w-full flex flex-col gap-8 md:flex-row">
        <DashboardSettingsSideMenu changeViewFn={setOpenView} openView={openView} pages={PAGES} />
        <div className="w-full flex flex-col gap-5 lg:max-w-1/2">
          <DashboardSettingsViewTitle openView={openView} />

          {openView === "details" && (
            <DashboardSettingsBusinessDetails
              settings={{ businessName: settings.name, language: "Polski", country: "Polska", currency: "PLN" }}
            />
          )}
          {openView === "locations" && (
            <DashboardSettingsBusinessLocation
              locationData={{ town: settings.town, district: settings.district, street: settings.street, zipcode: settings.zipcode }}
            />
          )}
          {openView === "links" && (
            <DashboardSettingsBusinessLinks
              links={{
                facebookUrl: settings.facebookUrl ?? "",
                instagramUrl: settings.instagramUrl ?? "",
                websiteUrl: settings.websiteUrl ?? "",
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}