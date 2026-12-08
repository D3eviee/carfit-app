'use client'

import { Spinner } from "@/components/spinner"
import { useModalStore } from "@/lib/store"
import { useCancelAppointment } from "@/lib/hooks/dashboard/useCancelAppointment"

export const DashboardCancelAppointmentModal = ({ appointmentId }: { appointmentId: string }) => {
  const closeModal = useModalStore((store) => store.closeModal)
  const { cancelAppointment, isPending } = useCancelAppointment(appointmentId)

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="calendar-cancel-title"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col px-3 pt-5 pb-3 bg-white ring-1 ring-white inset-shadow-white rounded-2xl text-black space-y-5"
    >
      <p id="calendar-cancel-title" className="px-1 text-[#191919] text-middle text-pretty text-left font-normal tracking-tighter">
        Czy na pewno chcesz odwołać wizytę? Czynność ta jest nieodwracalna.
      </p>
      <div className="w-full flex flex-row gap-2.5">
        <button
          type="button"
          onClick={closeModal}
          className="w-full text-center justify-center py-2 bg-[#F2F2F7] backdrop-blur-sm text-[#0C0C0C] rounded-3xl shadow-bnw-y-small shadow-inner-glass hover:cursor-pointer hover:bg-[#E1E1E6] active:scale-105"
        >
          Anuluj
        </button>
        <button
          type="button"
          onClick={() => cancelAppointment()}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2 bg-[#FF453A] text-white rounded-3xl shadow-inner-glass hover:cursor-pointer hover:bg-[#333] active:scale-105 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : "Odwołaj"}
        </button>
      </div>
    </div>
  )
}