import { ClientAppointmentList } from "@/components/user/appointments/ClientAppointmentList";

export default function ClientAppointments() {
  return (
    <div className="w-full flex flex-col gap-8 px-4 md:px-12 xl:px-40 2xl:px-60">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold text-main-black leading-none">Wizyty</h1>
        <p className="text-sm font-light text-main-black leading-none">Przeglądaj i zarządzaj swoimi wizytami</p>
      </div>

      <ClientAppointmentList />
    </div>
  )
}