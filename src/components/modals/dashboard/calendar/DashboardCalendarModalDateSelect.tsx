'use client'
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { todayWarsawKey } from "@/lib/calendar"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"

type DateSelectProps = {
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalDateSelect = ({ register, error }: DateSelectProps) => {
  return (
    <div className="w-1/3 flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="date" labelText="Dzień wizyty" />
      <input
        type="date"
        id="date"
        min={todayWarsawKey()}
        className="w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"
        {...register("date")}
      />
      <FormError error={error} />
    </div>
  )
}