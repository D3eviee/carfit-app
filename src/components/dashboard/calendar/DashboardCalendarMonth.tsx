'use client'
import { addMonths, eachDayOfInterval, endOfMonth, format, getDate, getISODay, isSameDay, isToday, startOfMonth, subMonths } from "date-fns"
import { pl } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/utils"
import { capitalize } from "@/lib/appointment"
import { useBusinessSmallCallendarStore } from "@/lib/store"

const WEEKDAYS = ["P", "W", "Ś", "C", "P", "S", "S"]

const VARIANTS = {
  mobile: {
    title: "text-sm text-[#191919] font-medium",
    navButton: "p-1 bg-[#191919] rounded-xl hover:bg-[#2A2A2A] active:scale-95",
    cell: "p-2",
    day: "hover:bg-[#F2F2F7] active:scale-95",
    selected: "hover:bg-[#191919]",
  },
  sidebar: {
    title: "text-sm text-[#333] font-medium leading-none",
    navButton: "p-1 bg-[#191919] rounded-lg border-[#D4D4D4] hover:bg-[#2B2B2B] hover:cursor-pointer active:scale-95",
    cell: "py-2",
    day: "",
    selected: "",
  },
}

export const DashboardCalendarMonth = ({ variant }: { variant: keyof typeof VARIANTS }) => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)
  const setActiveDay = useBusinessSmallCallendarStore((store) => store.setActiveDay)
  const styles = VARIANTS[variant]

  const days = eachDayOfInterval({ start: startOfMonth(activeDay), end: endOfMonth(activeDay) })
  const leadingBlanks = getISODay(days[0]) - 1
  const trailingBlanks = 7 - getISODay(days[days.length - 1])
  const monthLabel = `${capitalize(format(activeDay, "LLLL", { locale: pl }))} ${format(activeDay, "y")}`

  return (
    <div className="w-full shadow-sm rounded-2xl border-[0.5px] border-[#D4D4D4]">
      {/* NAVIGATION */}
      <div className="w-full flex items-center justify-between px-3 py-4">
        <h2 className={styles.title}>{monthLabel}</h2>
        <div className="flex flex-row gap-2">
          <button type="button" aria-label="Poprzedni miesiąc" className={styles.navButton} onClick={() => setActiveDay(subMonths(activeDay, 1))}>
            <ChevronLeft color="#FFF" size={22} strokeWidth={2} className="pr-0.5" aria-hidden />
          </button>
          <button type="button" aria-label="Następny miesiąc" className={styles.navButton} onClick={() => setActiveDay(addMonths(activeDay, 1))}>
            <ChevronRight color="#FFF" size={22} strokeWidth={2} className="pl-0.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* DAY NAMES */}
      <div aria-hidden className="w-full flex items-center justify-evenly py-1">
        {WEEKDAYS.map((dayName, i) => (
          <div key={i} className="w-full flex justify-center">
            <div className="text-center text-xs font-light text-[#191919]">{dayName}</div>
          </div>
        ))}
      </div>

      {/* DAYS */}
      <div className="w-full grid grid-cols-7">
        {Array.from({ length: leadingBlanks }, (_, i) => <div key={`lead-${i}`} />)}

        {days.map((day) => {
          const isSelected = isSameDay(activeDay, day)
          return (
            <div key={day.toISOString()} className={cn("flex flex-col justify-center items-center", styles.cell)}>
              <button
                type="button"
                aria-label={format(day, "d MMMM yyyy", { locale: pl })}
                aria-pressed={isSelected}
                onClick={() => setActiveDay(day)}
                className={cn(
                  "flex justify-center items-center font-semibold h-8 w-8 leading-none rounded-md hover:cursor-pointer",
                  styles.day,
                  isToday(day) ? "text-[#FF5F57]" : "text-[#191919]",
                  isSelected && cn("bg-[#191919] text-white font-semibold", styles.selected)
                )}
              >
                {getDate(day)}
              </button>
            </div>
          )
        })}

        {Array.from({ length: trailingBlanks }, (_, i) => <div key={`trail-${i}`} />)}
      </div>
    </div>
  )
}