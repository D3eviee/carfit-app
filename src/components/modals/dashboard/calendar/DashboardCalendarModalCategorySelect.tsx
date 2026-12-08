'use client'
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"
import { BusinessServicesData } from "@/actions/dashboard/services/actions"

type CategorySelectProps = {
  categories: BusinessServicesData
  register: UseFormRegister<AddNewAppointmentManual>
  error?: string
}

export const DashboardCalendarModalCategorySelect = ({ categories, register, error }: CategorySelectProps) => {
  return (
    <div className="flex flex-col w-full gap-2">
      <DashboardCalendarModalLabel htmlFor="category" labelText="Kategoria" />
      <select
        id="category"
        className="w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"
        {...register("category")}
      >
        <option value="" disabled>Wybierz</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>{category.name}</option>
        ))}
      </select>
      <FormError error={error} />
    </div>
  )
}