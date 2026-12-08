'use client'
import { useModalStore } from "@/lib/store"
import { AddButton } from "@/components/buttons/AddButton"
import { DashboardCalendarAddAppointmetModal } from "@/components/modals/dashboard/calendar/DashboardCalendarAddAppointmetModal"

export const DashboardCalendarAddAppointmentButton = () => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <AddButton type="button" onClick={() => openModal(<DashboardCalendarAddAppointmetModal />)}>
      Nowa wizyta
    </AddButton>
  )
}