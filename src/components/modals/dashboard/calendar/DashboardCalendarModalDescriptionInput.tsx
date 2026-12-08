'use client'
import TextareaAutosize from "react-textarea-autosize"
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"

type DescriptionInputProps = {
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalDescriptionInput = ({ register, error }: DescriptionInputProps) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="description" labelText="Dodatkowe informacje" />
      <TextareaAutosize
        id="description"
        minRows={1}
        maxRows={3}
        maxLength={250}
        className="w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"
        {...register("description")}
      />
      <FormError error={error} />
    </div>
  )
}