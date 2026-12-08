'use server'
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"
import { addDaysToKey, warsawDateTimeToUtc, weekdayNameFromKey } from "@/lib/calendar"
import { addNewAppointmentManualSchema } from "@/lib/schema"
import { markFinishedAppointments } from "@/lib/calendar-server"

const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się."
const INVALID = "Sprawdź poprawność danych"
const FETCH_ERROR = "Wystąpił problem serwera podczas ładowania danych"
const SLOT_TAKEN = "Ten termin jest już zajęty. Wybierz inną godzinę"

const isDateKey = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))

const titleCase = (value: string) =>
  value.trim().split(/\s+/).map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ")

// DASHBOARD/CALENDAR → visits of one Warsaw week (Monday 00:00 → next Monday 00:00)
export async function getAppointmentsForWeek(weekStartKey: unknown) {
  if (!isDateKey(weekStartKey)) return { success: false as const, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    await markFinishedAppointments(business.id)

    const reservations = await prisma.reservation.findMany({
      where: {
        businessId: business.id,
        status: { not: "canceled" },
        reservationStart: {
          gte: warsawDateTimeToUtc(weekStartKey, "00:00"),
          lt: warsawDateTimeToUtc(addDaysToKey(weekStartKey, 7), "00:00"),
        },
      },
      orderBy: { reservationStart: "asc" },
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
    console.error("getAppointmentsForWeek", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

export type CalendarAppointment = Extract<Awaited<ReturnType<typeof getAppointmentsForWeek>>, { success: true }>["data"][number]

// DASHBOARD/CALENDAR → MODAL: busy times of one Warsaw day
export async function getDayReservations(dateKey: unknown) {
  if (!isDateKey(dateKey)) return { success: false as const, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const data = await prisma.reservation.findMany({
      where: {
        businessId: business.id,
        status: "reserved",
        reservationStart: { lt: warsawDateTimeToUtc(addDaysToKey(dateKey, 1), "00:00") },
        reservationEnd: { gt: warsawDateTimeToUtc(dateKey, "00:00") },
      },
      select: { reservationStart: true, reservationEnd: true },
    })
    return { success: true as const, data }
  } catch (error) {
    console.error("getDayReservations", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/CALENDAR → MODAL: add a visit by hand.
// Price and duration come from the service in the database, never from the browser.
export async function addNewAppointmentManual(input: unknown): Promise<{ success: boolean; message: string }> {
  const parsed = addNewAppointmentManualSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const { service: serviceId, date, time, clientName, clientPhone, clientCar, description } = parsed.data
  const start = warsawDateTimeToUtc(date, time)
  if (start.getTime() <= Date.now()) return { success: false, message: "Nie można dodać wizyty w przeszłości" }

  try {
    const service = await prisma.service.findFirst({
      where: { id: serviceId, serviceId: business.id, archived: false },
      select: { id: true, duration: true, price: true },
    })
    if (!service) return { success: false, message: "Nie znaleziono usługi" }

    const end = new Date(start.getTime() + service.duration * 60_000)

    const workingDay = await prisma.workingDay.findFirst({
      where: { serviceId: business.id, dayOfWeek: weekdayNameFromKey(date) },
      select: { isOpen: true, open: true, close: true },
    })
    if (!workingDay?.isOpen) return { success: false, message: "Serwis jest nieczynny w tym dniu" }
    if (start < warsawDateTimeToUtc(date, workingDay.open) || end > warsawDateTimeToUtc(date, workingDay.close)) {
      return { success: false, message: "Wizyta wykracza poza godziny pracy" }
    }

    // Serializable: two tabs saving the same hour can't both pass the overlap check
    const created = await prisma.$transaction(
      async (tx) => {
        const overlap = await tx.reservation.findFirst({
          where: { businessId: business.id, status: "reserved", reservationStart: { lt: end }, reservationEnd: { gt: start } },
          select: { id: true },
        })
        if (overlap) return false

        await tx.reservation.create({
          data: {
            businessId: business.id,
            reservationStart: start,
            reservationEnd: end,
            duration: service.duration,
            charge: Number(service.price),
            status: "reserved",
            clientName: titleCase(clientName),
            clientPhone: clientPhone.replace(/\s+/g, ""),
            clientCar: clientCar || null,
            clientMessage: description || null,
            isAddedByBusiness: true,
            services: { create: [{ serviceId: service.id }] },
          },
          select: { id: true },
        })
        return true
      },
      { isolationLevel: "Serializable" }
    )

    if (!created) return { success: false, message: SLOT_TAKEN }
    return { success: true, message: "Dodano wizytę" }
  } catch (error) {
    if ((error as { code?: string })?.code === "P2034") return { success: false, message: SLOT_TAKEN }
    console.error("addNewAppointmentManual", error)
    return { success: false, message: "Wystąpił problem podczas dodawania wizyty" }
  }
}