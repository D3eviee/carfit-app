'use client'

import { format } from "date-fns"
import { displayAppointmentTime } from "@/utils"
import { getAppointmentTitle } from "@/lib/appointment"
import { AppoinmentProps } from "@/lib/types"
import { useModalStore } from "@/lib/store"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { DashboardReservationListItemStatus } from "./DashboardReservationListItemStatus"

export const DashboardReservationListItem = ({ reservation }: { reservation: AppoinmentProps }) => {
  const { duration, status, charge, reservationStart, service } = reservation
  const openModal = useModalStore((store) => store.openModal)

  return (
    <button
      type="button"
      onClick={() => openModal(<DashboardAppointmentDetailsModal appointmentData={reservation} />)}
      className="w-full text-left flex flex-row gap-2 px-2 py-4 border-1 border-[#E6E6E6] rounded-2xl hover:cursor-pointer active:scale-[0.98] hover:border-[#D4D4D4] transition-all duration-75 ease-in"
    >
      {/* APPOINTMENT TIME */}
      <span className="flex flex-col text-right text-main-black text-xl leading-6 px-1">
        <span className="font-medium">{format(reservationStart, "H")}</span>
        <span className="font-light">{format(reservationStart, "mm")}</span>
      </span>

      {/* DIVIDER LINE */}
      <hr className="h-full w-[0.5px] bg-[#D4D4D4]" />

      {/* APPOINTMENT DETAILS */}
      <span className="flex flex-col gap-2 w-full">
        <span className="text-middle text-main-black py-0.5">{getAppointmentTitle(service)}</span>

        <span className="flex flex-row gap-2 items-center">
          <span className="text-xs px-2 py-0.5 rounded-lg bg-[#F5F0FF] text-[#6D28D9] border-[0.5px] border-[#E0D4FF]">
            {displayAppointmentTime(duration)}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-lg bg-[#FAE8FF] text-[#C026D3] border-[0.5px] border-[#F5D0FE]">
            {charge} PLN
          </span>
        </span>

        <DashboardReservationListItemStatus status={status} />
      </span>
    </button>
  )
}