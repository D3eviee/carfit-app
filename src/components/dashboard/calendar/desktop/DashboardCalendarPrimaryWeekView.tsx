'use client'
import { addWeeks, format, isSameDay, isToday, subWeeks } from "date-fns"
import { pl } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/utils"
import { capitalize } from "@/lib/appointment"
import { useBusinessSmallCallendarStore } from "@/lib/store"
import { CALENDAR_HOURS, formatWeekRange, getWeekDays, toDateKey, toWarsawDateKey } from "@/lib/calendar"
import { useCalendarWeekAppointments } from "@/lib/hooks/dashboard/useCalendarWeekAppointments"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardCalendarPrimaryWeekViewAppointment } from "./DashboardCalendarPrimaryWeekViewAppointment"

export const DashboardCalendarPrimaryWeekView = () => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)
  const setActiveDay = useBusinessSmallCallendarStore((store) => store.setActiveDay)

  // The week always follows activeDay – no separate state to keep in sync
  const weekDays = getWeekDays(activeDay)
  const { data: appointments, status } = useCalendarWeekAppointments(toDateKey(weekDays[0]))

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const monthLabel = `${capitalize(format(weekDays[3], "LLLL", { locale: pl }))} ${format(weekDays[3], "y")}`

  return (
    <div className="relative w-full h-full flex flex-col border-[0.5px] overflow-clip border-[#D4D4D4] shadow-lg rounded-2xl min-h-0">
      {/* NAVIGATION */}
      <div className="relative flex items-center justify-between px-2 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Poprzedni tydzień"
            className="flex flex-row items-center bg-[#191919] rounded-xl pr-2 py-1 hover:bg-[#222] hover:cursor-pointer active:scale-95"
            onClick={() => setActiveDay(subWeeks(activeDay, 1))}
          >
            <ChevronLeft size={22} color="#FFF" strokeWidth={1} aria-hidden />
            <span className="text-white text-xs font-normal">{formatWeekRange(subWeeks(weekDays[0], 1))}</span>
          </button>
          <button
            type="button"
            aria-label="Następny tydzień"
            className="flex flex-row items-center bg-[#191919] rounded-xl pl-2 py-1 hover:bg-[#222] hover:cursor-pointer active:scale-95"
            onClick={() => setActiveDay(addWeeks(activeDay, 1))}
          >
            <span className="text-white text-xs font-normal">{formatWeekRange(addWeeks(weekDays[0], 1))}</span>
            <ChevronRight size={22} color="#FFF" strokeWidth={1} aria-hidden />
          </button>
          <p className="text-[#111] text-sm font-medium tracking-wide">{monthLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => !isSameDay(activeDay, new Date()) && setActiveDay(new Date())}
          className="bg-main-black rounded-xl px-4 py-1.5 text-white text-xs font-normal hover:bg-[#333] hover:cursor-pointer active:scale-[0.98]"
        >
          Dzisiaj
        </button>
      </div>

      {/* DAY HEADINGS */}
      <div className="flex flex-row justify-evenly border-y border-y-[#D4D4D4]">
        <div className="w-14" />
        <div className="flex flex-row w-full items-center justify-evenly py-1">
          {weekDays.map((day) => (
            <button
              key={day.toISOString()}
              type="button"
              aria-label={format(day, "EEEE d MMMM", { locale: pl })}
              aria-pressed={isSameDay(day, activeDay)}
              onClick={() => setActiveDay(day)}
              className="w-full flex flex-row items-center justify-center gap-1 hover:cursor-pointer"
            >
              <span className="text-base text-[#111] font-normal">{format(day, "iii", { locale: pl }).slice(0, 2)}</span>
              <span
                className={cn(
                  "text-base text-[#111] font-normal px-1 rounded-md",
                  isToday(day) && "bg-[#FF5F58] text-[#FFF] font-medium",
                  isSameDay(day, activeDay) && "bg-[#111] text-white"
                )}
              >
                {format(day, "d")}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="w-full h-full flex flex-row overflow-y-auto pt-1">
        <div className="flex flex-col h-fit">
          {CALENDAR_HOURS.map((hour) => (
            <div key={hour} className="h-20 flex items-start text-sm font-light px-2">{String(hour).padStart(2, "0")}:00</div>
          ))}
        </div>

        <div className="h-fit w-full flex flex-col">
          <div className="flex flex-row justify-evenly">
            {weekDays.map((day) => {
              const dayKey = toDateKey(day)
              return (
                <div key={dayKey} className="relative w-full flex flex-col border-l border-[#D4D4D4] first-of-type:border-l-0">
                  {CALENDAR_HOURS.map((hour) => <div key={hour} className="border-t border-[#D4D4D4] h-20" />)}
                  {appointments
                    .filter((item) => toWarsawDateKey(item.reservationStart) === dayKey)
                    .map((item) => <DashboardCalendarPrimaryWeekViewAppointment key={item.appointmentId} appointment={item} />)}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}