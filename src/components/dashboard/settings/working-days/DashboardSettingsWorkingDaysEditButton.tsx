'use client'
import { WorkingDay } from "@/lib/schema"
import { useModalStore, useSettingsEditingWorkingHours } from "@/lib/store"
import { DashboardSettingsEditButton } from "../DashboardSettingsEditButton"
import { DashboardSettingsEditWorkingHoursModal } from "@/components/modals/dashboard/settings/DashboardSettingsEditWorkingHoursModal"

export const DashboardSettingWorkingDaysEditButton = ({ workingHoursData }: { workingHoursData: WorkingDay[] }) => {
  const openModal = useModalStore((store) => store.openModal)
  const setDays = useSettingsEditingWorkingHours((store) => store.setDays)

  const handleOpeningEdit = () => {
    setDays(workingHoursData)
    openModal(<DashboardSettingsEditWorkingHoursModal />)
  }

  return <DashboardSettingsEditButton onClick={handleOpeningEdit} />
}