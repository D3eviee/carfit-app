import { AppointmentModalDetailsSectionContainer } from "../../AppointmentModalDetailsSectionContainer"

export const DashboardAppointmentDetailsModalMessage = ({ clientMessage }: { clientMessage: string | null }) => {
  return (
    <AppointmentModalDetailsSectionContainer title="Dodatkowe informacje">
      {clientMessage ? (
        <p className="text-sm text-main-black font-normal">{clientMessage}</p>
      ) : (
        <p className="text-sm text-main-black font-light">Nie przekazano dodatkowych informacji</p>
      )}
    </AppointmentModalDetailsSectionContainer>
  )
}