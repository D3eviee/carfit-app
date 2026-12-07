import { WorkingDay } from "@/lib/schema"
import { DashboardSettingsWorkingDaysGridItem } from "./DashboardSettingsWorkingDaysGridItem"

export const DashboardSettingsWorkingDaysGrid = ({ workingHoursData }: { workingHoursData: WorkingDay[] }) => {
  return (
    <div className="w-full flex flex-col gap-2">
      {workingHoursData.map((day) => (
        <DashboardSettingsWorkingDaysGridItem key={day.dayOfWeek} day={day} />
      ))}
    </div>
  )
}