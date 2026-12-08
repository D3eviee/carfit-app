'use client'

import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"
import { DashboardCalendarModalInput } from "./DashboardCalendarModalInput"

type PhoneInputProps = {
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalPhoneInput = ({ register, error }: PhoneInputProps) => {
  return (
    <div className="w-4/5 flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="clientPhone" labelText="Numer telefonu" />
      <DashboardCalendarModalInput type="tel" inputMode="tel" id="clientPhone" autoComplete="off" {...register("clientPhone")} />
      <FormError error={error} />
    </div>
  )
}