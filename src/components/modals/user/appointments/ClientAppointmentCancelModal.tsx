'use client'
import { Spinner } from "@/components/spinner"
import { useClientAppointmentCancel } from "@/lib/hooks/client/appointments/useClientAppointmentCancel"
import { ExitModalButton } from "../../ExitModalButton"

export const ClientAppointmentCancelModal = ({ appointmentId }: { appointmentId: string }) => {
  const { mutate: cancelAppointment, isPending } = useClientAppointmentCancel()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="cancel-appointment-title"
      aria-describedby="cancel-appointment-description"
      className="w-[min(360px,calc(100vw-32px))] flex flex-col gap-8 px-4 pb-4 pt-8 bg-[#F2F2F7] rounded-4xl"
    >
      <div className="flex flex-col gap-2.5 px-2">
        <h2 id="cancel-appointment-title" className="text-main-black text-middle leading-none font-semibold">Czy na pewno chcesz odwołać wizytę?</h2>
        <p id="cancel-appointment-description" className="text-main-black text-sm leading-none">Czynność ta jest nieodwracalna.</p>
      </div>
      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton />
        <button
          type="button"
          onClick={() => cancelAppointment(appointmentId)}
          disabled={isPending}
          aria-busy={isPending}
          className="w-full flex text-center justify-center py-2.5 bg-[#F95A59] rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#E84948] active:scale-xs transition duration-75 disabled:cursor-not-allowed"
        >
          {isPending ? <Spinner color="#FFF" /> : <p className="text-[#FFF]">Odwołaj</p>}
        </button>
      </div>
    </div>
  )
}