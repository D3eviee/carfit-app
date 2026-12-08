'use client'
import { useModalStore } from "@/lib/store"
import { ClientAppointmentDetailsModal } from "../../modals/user/appointments/ClientAppointmentDetailsModal"

export const ClientAppointmentDetailsButton = ({ appointmentId }: { appointmentId: string }) => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<ClientAppointmentDetailsModal appointmentId={appointmentId} />)}
      className="w-full text-center py-2.5 rounded-2xl bg-linear-to-b from-[#313131] to-[#141414] shadow-md text-white hover:bg-[#333] hover:cursor-pointer active:scale-xs hover:bg-linear-to-b hover:from-[#191919] hover:to-[#191919]"
    >
      <span className="text-[#F2F2F7] text-sm font-medium">Szczegóły</span>
    </button>
  )
}