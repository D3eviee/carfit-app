'use client'
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddNewAppointmentManual, addNewAppointmentManualSchema } from "@/lib/schema"
import { todayWarsawKey } from "@/lib/calendar"
import { useBusinessServices } from "@/lib/hooks/useBusinessServices"
import { useSettingsWorkingHours } from "@/lib/hooks/dashboard/useSettingsWorkingHours"
import { useAddNewAppointmentManually } from "@/lib/hooks/dashboard/useAddNewAppointmentManully"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { ExitModalButton } from "../../exit-modal-button"
import { DashboardCalendarModalCategorySelect } from "./DashboardCalendarModalCategorySelect"
import { DashboardCalendarModalServiceSelect } from "./DashboardCalendarModalServiceSelect"
import { DashboardCalendarModalDateSelect } from "./DashboardCalendarModalDateSelect"
import { DashboardCalendarModalTimeSelect } from "./DashboardCalendarModalTimeSelect"
import { DashboardCalendarModalNameInput } from "./DashboardCalendarModalNameInput"
import { DashboardCalendarModalPhoneInput } from "./DashboardCalendarModalPhoneInput"
import { DashboardCalendarModalCarInput } from "./DashboardCalendarModalCarInput"
import { DashboardCalendarModalDescriptionInput } from "./DashboardCalendarModalDescriptionInput"

export const DashboardCalendarAddAppointmetModal = () => {
  const { data: services, status: servicesStatus } = useBusinessServices()
  const { data: workingHours, status: hoursStatus } = useSettingsWorkingHours()
  const { mutate: addAppointment, isPending } = useAddNewAppointmentManually()

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<AddNewAppointmentManual>({
    resolver: zodResolver(addNewAppointmentManualSchema),
    defaultValues: {
      category: "",
      service: "",
      date: todayWarsawKey(),
      time: "",
      clientName: "",
      clientPhone: "",
      clientCar: "",
      description: "",
    },
  })

  const [category, serviceId, date] = watch(["category", "service", "date"])

  // A new category clears the service; a new service or day clears the time
  useEffect(() => setValue("service", ""), [category, setValue])
  useEffect(() => setValue("time", ""), [serviceId, date, setValue])

  if (servicesStatus === "pending" || hoursStatus === "pending") return <Spinner />
  if (servicesStatus === "error" || hoursStatus === "error") return <Error />

  const selectedService = services.find((item) => item.id === category)?.services.find((item) => item.id === serviceId)

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-appointment-title"
      noValidate
      onSubmit={handleSubmit((data) => addAppointment(data))}
      className="w-[min(700px,calc(100vw-32px))] flex flex-col gap-4 p-8 bg-white ring-1 ring-white inset-shadow-white rounded-4xl text-black space-y-5"
    >
      <h2 id="new-appointment-title" className="text-sm text-center text-main-black font-medium">Nowa wizyta</h2>

      <DashboardCalendarModalCategorySelect register={register} categories={services} error={errors.category?.message} />
      <DashboardCalendarModalServiceSelect register={register} categories={services} selectedCategory={category} error={errors.service?.message} />

      {/* DATE AND HOUR */}
      <div className="w-full flex flex-row gap-6">
        <DashboardCalendarModalDateSelect register={register} error={errors.date?.message} />
        {date && selectedService && (
          <DashboardCalendarModalTimeSelect
            date={date}
            duration={selectedService.duration}
            workingHours={workingHours}
            register={register}
            error={errors.time?.message}
          />
        )}
      </div>

      {/* CLIENT */}
      <div className="flex flex-row gap-6">
        <DashboardCalendarModalNameInput register={register} error={errors.clientName?.message} />
        <DashboardCalendarModalPhoneInput register={register} error={errors.clientPhone?.message} />
      </div>
      <DashboardCalendarModalCarInput register={register} error={errors.clientCar?.message} />
      <DashboardCalendarModalDescriptionInput register={register} error={errors.description?.message} />

      {/* ACTIONS */}
      <div className="w-full flex flex-row gap-6">
        <ExitModalButton />
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-main-black rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#333] active:scale-xs transition duration-75 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <span className="text-white">Dodaj wizytę</span>}
        </button>
      </div>
    </form>
  )
}