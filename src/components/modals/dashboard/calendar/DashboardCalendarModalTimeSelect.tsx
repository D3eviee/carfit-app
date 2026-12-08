'use client'
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual, WorkingDay } from "@/lib/schema"
import { getFreeSlots, weekdayNameFromKey } from "@/lib/calendar"
import { useCalendarDayReservations } from "@/lib/hooks/dashboard/useCalendarDayReservations"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"

type TimeSelectProps = {
  date: string
  duration: number
  workingHours: WorkingDay[]
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalTimeSelect = ({ date, duration, workingHours, register, error }: TimeSelectProps) => {
  const { data: busy, status } = useCalendarDayReservations(date)

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const workingDay = workingHours.find((day) => day.dayOfWeek === weekdayNameFromKey(date))
  const isOpen = workingDay?.isOpen ?? false
  const slots = isOpen ? getFreeSlots(date, workingDay, duration, busy) : []
  const placeholder = !isOpen ? "Nieczynne" : slots.length === 0 ? "Brak wolnych godzin" : "Wybierz godzinę"

  return (
    <div className="w-1/3 flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="time" labelText="Godzina" />
      <select
        id="time"
        disabled={slots.length === 0}
        className="w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4] disabled:cursor-not-allowed"
        {...register("time")}
      >
        <option value="" disabled hidden>{placeholder}</option>
        {slots.map((time) => (
          <option key={time} value={time}>{time}</option>
        ))}
      </select>
      <FormError error={error} />
    </div>
  )
}