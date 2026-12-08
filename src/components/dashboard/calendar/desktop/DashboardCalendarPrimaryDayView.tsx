'use client'
import { addDays, format, isSameDay, subDays } from "date-fns"
import { pl } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { capitalize } from "@/lib/appointment"
import { useBusinessSmallCallendarStore } from "@/lib/store"
import { CALENDAR_HOURS, getWeekDays, toDateKey, toWarsawDateKey } from "@/lib/calendar"
import { useCalendarWeekAppointments } from "@/lib/hooks/dashboard/useCalendarWeekAppointments"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardCalendarPrimaryDayViewAppointment } from "./DashboardCalendarPrimaryDayViewAppointment"

const shortDayLabel = (day: Date) => `${capitalize(format(day, "EEEEEE", { locale: pl }))} ${format(day, "d")}`

export const DashboardCalendarPrimaryDayView = () => {
  const activeDay = useBusinessSmallCallendarStore((store) => store.activeDay)
  const setActiveDay = useBusinessSmallCallendarStore((store) => store.setActiveDay)

  const { data: appointments, status } = useCalendarWeekAppointments(toDateKey(getWeekDays(activeDay)[0]))

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const activeKey = toDateKey(activeDay)
  const dayAppointments = appointments.filter((item) => toWarsawDateKey(item.reservationStart) === activeKey)
  const todayFormatted = `${capitalize(format(activeDay, "iiii", { locale: pl }))}, ${format(activeDay, "d")} ${capitalize(format(activeDay, "LLLL", { locale: pl }))} ${format(activeDay, "y")}`

  return (
    <div className="relative w-full h-full flex flex-col border-[0.5px] border-[#D4D4D4] shadow-lg rounded-2xl min-h-0">
      {/* NAVIGATION */}
      <div className="relative flex flex-row items-center justify-between px-2 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Poprzedni dzień"
            className="flex flex-row items-center bg-main-black rounded-xl pr-4 pl-2 py-1 hover:bg-[#333] hover:cursor-pointer active:scale-95"
            onClick={() => setActiveDay(subDays(activeDay, 1))}
          >
            <ChevronLeft size={22} color="#FFF" strokeWidth={1} aria-hidden />
            <span className="text-white text-xs font-normal">{shortDayLabel(subDays(activeDay, 1))}</span>
          </button>
          <button
            type="button"
            aria-label="Następny dzień"
            className="flex flex-row items-center bg-main-black rounded-xl pr-2 pl-4 py-1 hover:bg-[#333] hover:cursor-pointer active:scale-95"
            onClick={() => setActiveDay(addDays(activeDay, 1))}
          >
            <span className="text-white text-xs font-normal">{shortDayLabel(addDays(activeDay, 1))}</span>
            <ChevronRight size={22} color="#FFF" strokeWidth={1} aria-hidden />
          </button>
          <p className="text-[#111] text-sm font-medium tracking-wide">{todayFormatted}</p>
        </div>
        <button
          type="button"
          onClick={() => !isSameDay(activeDay, new Date()) && setActiveDay(new Date())}
          className="bg-main-black rounded-xl px-4 py-1.5 text-white text-xs font-normal hover:bg-[#333] hover:cursor-pointer active:scale-[0.98]"
        >
          Dzisiaj
        </button>
      </div>

      {/* CONTENT */}
      <div className="w-full h-full flex flex-row overflow-y-auto pt-1">
        <div className="flex flex-col h-fit">
          {CALENDAR_HOURS.map((hour) => (
            <div key={hour} className="h-20 flex items-start text-sm font-light px-2">{String(hour).padStart(2, "0")}:00</div>
          ))}
        </div>

        <div className="h-fit w-full flex flex-col">
          <div className="relative w-full">
            {CALENDAR_HOURS.map((hour) => <div key={hour} className="border-t-[0.5px] border-[#D4D4D4] h-20" />)}
            {dayAppointments.map((item) => <DashboardCalendarPrimaryDayViewAppointment key={item.appointmentId} appointment={item} />)}
          </div>
        </div>
      </div>
    </div>
  )
}