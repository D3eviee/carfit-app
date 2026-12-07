'use client'
import { useSettingsEditingWorkingHours } from "@/lib/store"
import { CLOSE_HOURS, OPEN_HOURS } from "@/lib/constants/working-hours"

export const DashboardSettingsWorkingDaysEditGridItemSelect = ({ day }: { day: string }) => {
  const updateOpenHour = useSettingsEditingWorkingHours((store) => store.updateOpenHour)
  const updateCloseHour = useSettingsEditingWorkingHours((store) => store.updateCloseHour)
  const open = useSettingsEditingWorkingHours((store) => store.days.find((d) => d.dayOfWeek === day)?.open ?? OPEN_HOURS[0])
  const close = useSettingsEditingWorkingHours((store) => store.days.find((d) => d.dayOfWeek === day)?.close ?? CLOSE_HOURS[0])

  const closeOptions = CLOSE_HOURS.filter((time) => time > open)

  const handleOpenChange = (value: string) => {
    updateOpenHour(day, value)
    // Keep closing after opening – otherwise the select shows one hour and saves another
    if (close <= value) updateCloseHour(day, CLOSE_HOURS.find((time) => time > value) ?? CLOSE_HOURS[CLOSE_HOURS.length - 1])
  }

  return (
    <div className="w-full flex flex-row gap-5">
      <select
        aria-label={`${day} – otwarcie`}
        className="ring-1 py-2 px-8 ring-[#D4D4D4] rounded-xl text-center text-sm"
        value={open}
        onChange={(e) => handleOpenChange(e.target.value)}
      >
        {OPEN_HOURS.map((time) => (
          <option key={time} value={time}>{time}</option>
        ))}
      </select>

      <select
        aria-label={`${day} – zamknięcie`}
        className="ring-1 py-1.5 px-8 ring-[#D4D4D4] rounded-xl text-center text-sm"
        value={close}
        onChange={(e) => updateCloseHour(day, e.target.value)}
      >
        {closeOptions.map((time) => (
          <option key={time} value={time}>{time}</option>
        ))}
      </select>
    </div>
  )
}