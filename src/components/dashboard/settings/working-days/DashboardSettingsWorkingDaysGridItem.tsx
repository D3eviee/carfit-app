// dashboard-settings-working-days-grid-item.tsx
import { WorkingDay } from "@/lib/schema"

export const DashboardSettingsWorkingDaysGridItem = ({ day }: { day: WorkingDay }) => {
  return (
    <div className="flex justify-between items-center p-4 rounded-2xl bg-[#FFF] border-[#D4D4D4] border-[1px]">
      <p className="text-sm text-main-black font-medium">{day.dayOfWeek}</p>
      <p className="text-sm text-main-black font-light">{day.isOpen ? `${day.open} - ${day.close}` : "Zamknięte"}</p>
    </div>
  )
}