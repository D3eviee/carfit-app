'use client'

import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"
import { DashboardCalendarModalInput } from "./DashboardCalendarModalInput"

type CarInputProps = {
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalCarInput = ({ register, error }: CarInputProps) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="clientCar" labelText="Pojazd" />
      <DashboardCalendarModalInput type="text" id="clientCar" autoComplete="off" {...register("clientCar")} />
      <FormError error={error} />
    </div>
  )
}