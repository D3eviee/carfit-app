'use client'
import { useSettingsEditingWorkingHours } from "@/lib/store"
import { DashboardSettingsWorkingDaysEditGridItemSelect } from "./DashboardSettingsWorkingDaysEditGridItemSelect"
import { DashboardSettingsWorkingDaysEditGridItemToggle } from "./DashboardSettingsWorkingDaysEditGridItemToggle"

export const DashboardSettingsWorkingDaysEditGridItem = ({ day }: { day: string }) => {
  const isOpen = useSettingsEditingWorkingHours((store) => store.days.find((d) => d.dayOfWeek === day)?.isOpen ?? false)

  return (
    <div className="w-full flex flex-col gap-2.5 px-2">
      <p className="text-sm text-main-black font-medium">{day}</p>
      <div className="w-full flex flex-row items-center justify-between min-h-9">
        {isOpen ? (
          <DashboardSettingsWorkingDaysEditGridItemSelect day={day} />
        ) : (
          <p className="text-sm text-[#191919] font-normal">Nieczynne</p>
        )}
        <DashboardSettingsWorkingDaysEditGridItemToggle day={day} />
      </div>
    </div>
  )
}