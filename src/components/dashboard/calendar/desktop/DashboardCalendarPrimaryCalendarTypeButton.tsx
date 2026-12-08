'use client'
import { cn } from "@/utils"
import { useBusinessCalendarNavigationStore } from "@/lib/store"

const OPTIONS = [
  { type: "week", label: "Tydzień" },
  { type: "day", label: "Dzień" },
] as const

export const DashboardCalendarPrimaryCalendarTypeButton = () => {
  const calendarType = useBusinessCalendarNavigationStore((store) => store.calendarType)
  const setCalendarType = useBusinessCalendarNavigationStore((store) => store.setCalendarType)

  return (
    <div role="group" aria-label="Widok kalendarza" className="box-border flex bg-[#F2F2F7] rounded-xl p-1">
      {OPTIONS.map((option) => (
        <button
          key={option.type}
          type="button"
          aria-pressed={calendarType === option.type}
          onClick={() => setCalendarType(option.type)}
          className={cn(
            "w-20 flex justify-center items-center rounded-lg text-sm px-3 py-1 hover:cursor-pointer",
            calendarType === option.type && "bg-[#FFF] ring-[0.2px] ring-[#CCCCCC]"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}