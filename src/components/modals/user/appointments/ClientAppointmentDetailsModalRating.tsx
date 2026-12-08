'use client'
import { StarIcon } from "lucide-react"
import { AppointmentModalDetailsSectionContainer } from "@/components/modals/AppointmentModalDetailsSectionContainer"
import { ClientAppointment } from "@/actions/client/appointments/actions"

type ClientAppointmentDetailsModalRatingProps = {
  review: NonNullable<ClientAppointment["Review"]>
  onEdit: () => void
}

export const ClientAppointmentDetailsModalRating = ({ review, onEdit }: ClientAppointmentDetailsModalRatingProps) => {
  return (
    <AppointmentModalDetailsSectionContainer title="Twoja recenzja">
      <div className="flex flex-col gap-2">
        <div className="flex flex-row justify-between items-center px-1.5">
          <div className="flex flex-row gap-1" role="img" aria-label={`Ocena ${review.rate} z 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} size={22} strokeWidth={1} color="#08F" fill={i + 1 <= review.rate ? "#08F" : "transparent"} aria-hidden />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 bg-[#F2F2F6] px-3 py-3 rounded-xl">
        <div className="flex flex-row items-start justify-between">
          <p className="font-semibold text-sm px-3 w-20">Tytuł</p>
          <p className="w-full text-black text-sm font-normal break-words">{review.title}</p>
        </div>

        <hr className="h-1 text-[#D4D4D4]" />

        <div className="flex flex-row items-start justify-between">
          <p className="font-semibold text-sm px-3 w-20">Opinia</p>
          <p className="w-full text-black text-sm font-normal whitespace-pre-line break-words">{review.content}</p>
        </div>
      </div>

      <div className="flex justify-end px-1.5">
        <button type="button" onClick={onEdit} className="bg-main-black w-fit px-10 py-1.5 text-sm text-[#FFF] rounded-xl">
          Edytuj
        </button>
      </div>
    </AppointmentModalDetailsSectionContainer>
  )
}