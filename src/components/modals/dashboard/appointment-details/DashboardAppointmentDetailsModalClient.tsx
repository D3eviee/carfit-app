'use client'

import Image from "next/image"
import { formatPhoneNumber } from "@/utils"
import defaultImage from "@/../public/default_user_image.png"
import { AppointmentModalDetailsSectionContainer } from "../../AppointmentModalDetailsSectionContainer"

type DashboardAppointmentDetailsModalClientProps = {
  imageUrl: string | null
  clientName: string
  clientPhone: string
  clientCar: string | null
}

export const DashboardAppointmentDetailsModalClient = ({
  clientName,
  clientPhone,
  imageUrl,
  clientCar,
}: DashboardAppointmentDetailsModalClientProps) => {
  return (
    <AppointmentModalDetailsSectionContainer title="Klient">
      <div className="px-1 flex flex-col gap-5.5">
        <div className="flex flex-row gap-2 items-center">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-[0.5px] border-[#F2F2F7] shadow-md">
            <Image alt="" src={imageUrl || defaultImage} fill sizes="40px" className="object-cover" />
          </div>
          <p className="text-middle text-main-black">{clientName}</p>
        </div>

        <dl className="flex flex-col gap-4">
          <div className="flex flex-row justify-between text-[#555] text-sm leading-none">
            <dt>Telefon</dt>
            <dd>{formatPhoneNumber(clientPhone)}</dd>
          </div>
          {clientCar && (
            <div className="flex flex-row justify-between text-[#555] text-sm leading-none">
              <dt>Pojazd</dt>
              <dd>{clientCar}</dd>
            </div>
          )}
        </dl>
      </div>
    </AppointmentModalDetailsSectionContainer>
  )
}