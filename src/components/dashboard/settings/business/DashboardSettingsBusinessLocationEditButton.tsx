'use client'

import { useModalStore } from "@/lib/store"
import { LocationSettings } from "@/lib/schema"
import { DashboardSettingsEditLocationModal } from "@/components/modals/dashboard/settings/DashboardSettingsEditLocationModal"
import { DashboardSettingsEditButton } from "../DashboardSettingsEditButton"

export const DashboardSettingsBusinessLocationEditButton = ({ locationData }: { locationData: LocationSettings }) => {
  const openModal = useModalStore((store) => store.openModal)

  return <DashboardSettingsEditButton onClick={() => openModal(<DashboardSettingsEditLocationModal locationData={locationData} />)} />
}