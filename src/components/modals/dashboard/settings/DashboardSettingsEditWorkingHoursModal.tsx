'use client'
import { ModalButtonBack } from "@/components/buttons/ModalButtonBack"
import { useSettingsEditingWorkingHours } from "@/lib/store"
import { DashboardSettingsSaveButton } from "./DashboardSettingsSaveButton"
import { useSettingsSaveWorkingHours } from "@/lib/hooks/dashboard/useSettingsSaveWorkingHours"
import { DashboardSettingsWorkingDaysEditGrid } from "@/components/dashboard/settings/working-days/DashboardSettingsWorkingDaysEditGrid"

export const DashboardSettingsEditWorkingHoursModal = () => {
  const days = useSettingsEditingWorkingHours((store) => store.days)
  const { mutate: saveHours, isPending } = useSettingsSaveWorkingHours()

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edytuj godziny pracy"
      className="w-full h-full flex flex-col gap-10 bg-white sm:max-w-[450px] sm:h-fit sm:rounded-4xl sm:inset-shadow-glass sm:shadow-xs sm:ring sm:ring-[#D4D4D4] sm:py-5"
    >
      <div className="w-full px-4 py-4">
        <ModalButtonBack />
      </div>
      <div className="px-4 flex flex-col gap-10">
        <DashboardSettingsWorkingDaysEditGrid days={days.map((day) => day.dayOfWeek)} />
        <DashboardSettingsSaveButton onClick={() => saveHours(days)} isPending={isPending} />
      </div>
    </div>
  )
}