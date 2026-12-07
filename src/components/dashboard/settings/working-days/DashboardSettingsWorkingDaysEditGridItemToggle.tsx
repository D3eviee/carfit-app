'use client'
import { cn } from "@/utils"
import { useSettingsEditingWorkingHours } from "@/lib/store"

export const DashboardSettingsWorkingDaysEditGridItemToggle = ({ day }: { day: string }) => {
  const toggleIsOpen = useSettingsEditingWorkingHours((store) => store.toggleIsOpen)
  const isOpen = useSettingsEditingWorkingHours((store) => store.days.find((d) => d.dayOfWeek === day)?.isOpen ?? false)

  return (
    <label className="relative cursor-pointer inline-block h-6.5">
      <input
        type="checkbox"
        role="switch"
        aria-label={`${day} – czynne`}
        className="sr-only peer"
        checked={isOpen}
        onChange={() => toggleIsOpen(day)}
      />
      <span
        aria-hidden
        className={cn(
          "block w-14 h-6 rounded-full transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#31D158]/50",
          isOpen ? "bg-[#31D158]" : "bg-gray-300"
        )}
      />
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300",
          isOpen && "translate-x-8"
        )}
      />
    </label>
  )
}