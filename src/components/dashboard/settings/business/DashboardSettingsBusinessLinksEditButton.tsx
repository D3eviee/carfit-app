'use client'
import { useModalStore } from "@/lib/store"
import { DashboardSettingsEditLinksModal } from "@/components/modals/dashboard/settings/DashboardSettingsEditLinksModal"
import { DashboardSettingsEditButton } from "../DashboardSettingsEditButton"
import type { SocialLinksData } from "./DashboardSettingsBusinessLinks"

export const DashboardSettingsBusinessLinksEditButton = ({ linksData }: { linksData: SocialLinksData }) => {
  const openModal = useModalStore((store) => store.openModal)

  return <DashboardSettingsEditButton onClick={() => openModal(<DashboardSettingsEditLinksModal {...linksData} />)} />
}