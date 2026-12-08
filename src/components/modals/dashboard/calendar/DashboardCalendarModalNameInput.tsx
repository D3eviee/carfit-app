'use client'
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"
import { DashboardCalendarModalInput } from "./DashboardCalendarModalInput"

type NameInputProps = {
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalNameInput = ({ register, error }: NameInputProps) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="clientName" labelText="Imię i nazwisko" />
      {/* off: this is the client's name, not the logged-in owner's */}
      <DashboardCalendarModalInput type="text" id="clientName" autoComplete="off" {...register("clientName")} />
      <FormError error={error} />
    </div>
  )
}