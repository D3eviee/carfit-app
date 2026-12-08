'use client'
import { addWeeks, format, getDate, isSameDay, subWeeks } from "date-fns"
import { pl } from "date-fns/locale"
import { cn } from "@/utils"
import { capitalize } from "@/lib/appointment"
import { useBusinessSmallCallendarStore } from "@/lib/store"
import { CALENDAR_HOURS, formatWeekRange, getWeekDays, toDateKey, toWarsawDateKey } from "@/lib/calendar"
import { useCalendarWeekAppointments } from "@/lib/hooks/dashboard/useCalendarWeekAppointments"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardCalendarMobileDayViewAppointment } from "./DashboardCalendarMobileDayViewAppointment"

const WEEKDAYS = ["P", "W", "Ś", "C", "P", "S", "S"]
const navButtonClass = "w-full flex justify-center items-center bg-[#F2F2F7] rounded-xl py-1.5 inset-shadow-glass hover:bg-[#F9F9F9] active:scale-95"

export const DashboardCalendarMobileDayView = () => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)
  const setActiveDay = useBusinessSmallCallendarStore((store) => store.setActiveDay)

  const weekDays = getWeekDays(activeDay)
  const { data: appointments, status } = useCalendarWeekAppointments(toDateKey(weekDays[0]))

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const activeKey = toDateKey(activeDay)
  const dayAppointments = appointments.filter((item) => toWarsawDateKey(item.reservationStart) === activeKey)
  const fullDate = `${capitalize(format(activeDay, "EEEE", { locale: pl }))} - ${format(activeDay, "d")} ${capitalize(format(activeDay, "LLL", { locale: pl }))} ${format(activeDay, "y")}`

  return (
    <div className="w-full h-full flex flex-col rounded-2xl py-3 border-[0.5px] border-[#D4D4D4]">
      {/* HEADER */}
      <div className="w-full flex flex-col gap-3">
        {/* WEEK NAVIGATION */}
        <div className="flex flex-row gap-8 px-3">
          <button type="button" aria-label="Poprzedni tydzień" className={navButtonClass} onClick={() => setActiveDay(subWeeks(activeDay, 1))}>
            <span className="text-[#191919] text-sm">{formatWeekRange(subWeeks(weekDays[0], 1))}</span>
          </button>
          <button type="button" aria-label="Następny tydzień" className={navButtonClass} onClick={() => setActiveDay(addWeeks(activeDay, 1))}>
            <span className="text-[#191919] text-sm">{formatWeekRange(addWeeks(weekDays[0], 1))}</span>
          </button>
        </div>

        {/* DAY LETTERS */}
        <div aria-hidden className="w-full flex items-center justify-evenly py-1">
          {WEEKDAYS.map((dayName, i) => (
            <div key={i} className="w-full flex justify-center">
              <div className="text-center text-xs font-light text-[#111]">{dayName}</div>
            </div>
          ))}
        </div>

        {/* DAY NUMBERS */}
        <div className="w-full flex items-center justify-evenly">
          {weekDays.map((day) => {
            const isSelected = isSameDay(day, activeDay)
            return (
              <div key={day.toISOString()} className="w-full flex justify-center">
                <button
                  type="button"
                  aria-label={format(day, "EEEE d MMMM", { locale: pl })}
                  aria-pressed={isSelected}
                  onClick={() => setActiveDay(day)}
                  className={cn("text-center text-xs font-light text-[#111] px-3 py-1 rounded-full", isSelected && "bg-[#FF5F57] text-white font-medium")}
                >
                  {getDate(day)}
                </button>
              </div>
            )
          })}
        </div>

        {/* SELECTED DAY */}
        <div className="flex justify-center border-y-[0.5px] p-0.5 border-y-[#D4D4D4]">
          <p className="text-sm text-[#2B2B2B] font-medium">{fullDate}</p>
        </div>
      </div>

      <div className="overflow-auto pt-3 scrollbar-none">
        <div className="flex flex-row">
          {/* HOURS */}
          <div className="flex flex-col p-1">
            {CALENDAR_HOURS.map((hour) => (
              <div key={hour} className="h-20 flex justify-center items-start">
                <p className="text-sm text-[#191919] font-light">{hour}:00</p>
              </div>
            ))}
          </div>

          {/* DAY COLUMN */}
          <div className="relative w-full pr-1">
            {CALENDAR_HOURS.map((hour) => <div key={hour} className="h-20 border-t-[0.5px] border-t-[#D4D4D4]" />)}
            {dayAppointments.map((item) => <DashboardCalendarMobileDayViewAppointment key={item.appointmentId} appointment={item} />)}
          </div>
        </div>
      </div>
    </div>
  )
}