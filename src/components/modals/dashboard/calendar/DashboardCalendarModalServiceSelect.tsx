'use client'
import { UseFormRegister } from "react-hook-form"
import { AddNewAppointmentManual } from "@/lib/schema"
import { FormError } from "@/components/forms/FormError"
import { DashboardCalendarModalLabel } from "./DashboardCalendarModalLabel"
import { BusinessServicesData } from "@/actions/dashboard/services/actions"

type ServiceSelectProps = {
  categories: BusinessServicesData
  register: UseFormRegister<AddNewAppointmentManual>
  selectedCategory: string
  error?: string
}

export const DashboardCalendarModalServiceSelect = ({ categories, register, selectedCategory, error }: ServiceSelectProps) => {
  const services = categories.find((category) => category.id === selectedCategory)?.services ?? []

  return (
    <div className="flex flex-col gap-2">
      <DashboardCalendarModalLabel htmlFor="service" labelText="Usługa" />
      <select
        id="service"
        className="w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"
        {...register("service")}
      >
        <option value="" disabled>Wybierz</option>
        {services.map((service) => (
          <option key={service.id} value={service.id}>{service.name}</option>
        ))}
      </select>
      <FormError error={error} />
    </div>
  )
}