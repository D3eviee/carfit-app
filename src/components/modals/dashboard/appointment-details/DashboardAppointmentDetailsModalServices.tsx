import { AppointmentModalDetailsSectionContainer } from "../../AppointmentModalDetailsSectionContainer";

type DashboardAppointmentDetailsModalServicesProps = {
  service: { name: string; price: string }[]
  charge: number
}

export const DashboardAppointmentDetailsModalServices = ({ service, charge }: DashboardAppointmentDetailsModalServicesProps) => {
  return (
    <AppointmentModalDetailsSectionContainer title="Usługi">
      {service.map((item, index) => (
        <div key={`${item.name}-${index}`} className="px-1 flex flex-row justify-between text-[#555] text-sm leading-none">
          <p>{item.name}</p>
          <p>{item.price} PLN</p>
        </div>
      ))}

      <hr className="w-full text-[#D4D4D4]" />

      <div className="px-1 flex flex-row justify-between text-main-black text-sm font-semibold">
        <p>Suma</p>
        <p>{charge} PLN</p>
      </div>
    </AppointmentModalDetailsSectionContainer>
  )
}