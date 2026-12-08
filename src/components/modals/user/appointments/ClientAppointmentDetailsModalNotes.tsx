import { AppointmentModalDetailsSectionContainer } from "@/components/modals/AppointmentModalDetailsSectionContainer"

export const ClientAppointmentDetailsModalNotes = ({ clientMessage }: { clientMessage: string | null }) => {
  return (
    <AppointmentModalDetailsSectionContainer title="Dodatkowe informacje">
      {clientMessage ? (
        <p className="text-sm text-main-black font-normal whitespace-pre-line break-words">{clientMessage}</p>
      ) : (
        <p className="text-sm text-main-black font-light text-center">Nie przekazano dodatkowych informacji</p>
      )}
    </AppointmentModalDetailsSectionContainer>
  )
}