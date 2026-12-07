'use server'
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"

const FETCH_ERROR = "Wystąpił błąd podczas pobierania danych"

// DASHBOARD/APPOINTMENTS → all of this business's visits, newest first
export async function getAppointmentsTableData() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: "Brak autoryzacji. Zaloguj się do panelu." }

  try {
    const reservations = await prisma.reservation.findMany({
      where: { businessId: business.id },
      orderBy: { reservationStart: "desc" },
      select: {
        id: true,
        clientName: true,
        clientPhone: true,
        clientMessage: true,
        clientCar: true,
        duration: true,
        reservationStart: true,
        charge: true,
        status: true,
        client: { select: { name: true, phone: true, image: true } },
        services: { select: { service: { select: { name: true, price: true } } } },
      },
    })

    const data = reservations.map((item) => ({
      appointmentId: item.id,
      // Registered client → their current profile; guest → what they typed when booking
      clientName: item.client?.name ?? item.clientName,
      clientPhone: item.client?.phone ?? item.clientPhone,
      clientImage: item.client?.image ?? null,
      clientMessage: item.clientMessage,
      clientCar: item.clientCar,
      reservationStart: item.reservationStart,
      duration: item.duration,
      charge: item.charge,
      status: item.status,
      service: item.services.map(({ service }) => ({ name: service.name, price: service.price })),
    }))

    return { success: true as const, data }
  } catch (error) {
    console.error("getAppointmentsTableData", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

export type AppointmentTableRow = Extract<Awaited<ReturnType<typeof getAppointmentsTableData>>, { success: true }>["data"][number]