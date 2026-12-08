'use server'

import prisma from "@/lib/db"
import { userAuth } from "@/lib/auth"
import { isUniqueViolation } from "@/lib/prisma-errors"
import { clientReviewSchema } from "@/lib/schema"
import { markClientFinishedAppointments } from "@/lib/appointments-server"

const UNAUTHORIZED = "Użytkownik niezalogowany. Odmowa dostępu."
const INVALID = "Sprawdź poprawność danych"

type ActionResult = { success: boolean; message: string }

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64

// APPOINTMENTS → add review (only for the client's OWN, finished visit; business comes from the visit)
export async function addClientReview(input: unknown): Promise<ActionResult> {
  const parsed = clientReviewSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { appointmentId, rate, title, comment } = parsed.data

  try {
    const reservation = await prisma.reservation.findFirst({
      where: { id: appointmentId, clientId: user.id, status: "finished" },
      select: { businessId: true, Review: { select: { id: true } } },
    })
    if (!reservation) return { success: false, message: "Opinię można dodać tylko do zakończonej wizyty" }
    if (reservation.Review) return { success: false, message: "Opinia do tej wizyty już istnieje" }

    await prisma.review.create({
      data: {
        reservationId: appointmentId,
        clientId: user.id,
        serviceId: reservation.businessId,
        rate,
        title,
        content: comment,
      },
      select: { id: true },
    })
    return { success: true, message: "Opinia została dodana" }
  } catch (error) {
    if (isUniqueViolation(error)) return { success: false, message: "Opinia do tej wizyty już istnieje" }
    console.error("addClientReview", error)
    return { success: false, message: "Wystąpił problem podczas dodawania opinii" }
  }
}

// APPOINTMENTS → edit OWN review
export async function editClientReview(input: unknown): Promise<ActionResult> {
  const parsed = clientReviewSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { appointmentId, rate, title, comment } = parsed.data

  try {
    const result = await prisma.review.updateMany({
      where: { reservationId: appointmentId, clientId: user.id },
      data: { rate, title, content: comment },
    })
    if (result.count === 0) return { success: false, message: "Nie znaleziono opinii" }

    return { success: true, message: "Zapisano zmiany" }
  } catch (error) {
    console.error("editClientReview", error)
    return { success: false, message: "Wystąpił problem podczas aktualizowania opinii" }
  }
}

// APPOINTMENTS → all client appointments
export async function getClientAppointments() {
  const user = await userAuth()
  if (!user.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    await markClientFinishedAppointments(user.id)

    const data = await prisma.reservation.findMany({
      where: { clientId: user.id },
      orderBy: { reservationStart: "desc" },
      select: {
        id: true,
        reservationStart: true,
        duration: true,
        status: true,
        clientMessage: true,
        services: { select: { service: { select: { name: true, price: true } } } },
        business: { select: { id: true, image: true, name: true, street: true, district: true, town: true } },
        Review: { select: { id: true, content: true, rate: true, title: true, reservationId: true } },
      },
    })

    return { success: true as const, data }
  } catch (error) {
    console.error("getClientAppointments", error)
    return { success: false as const, message: "Błąd podczas ładowania danych" }
  }
}

export type ClientAppointment = Extract<Awaited<ReturnType<typeof getClientAppointments>>, { success: true }>["data"][number]

// APPOINTMENTS → cancel OWN upcoming visit
export async function deleteAppointment(appointmentId: unknown): Promise<ActionResult> {
  if (!isId(appointmentId)) return { success: false, message: INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.reservation.updateMany({
      where: { id: appointmentId, clientId: user.id, status: "reserved", reservationStart: { gt: new Date() } },
      data: { status: "canceled" },
    })
    if (result.count === 0) return { success: false, message: "Tej wizyty nie można już odwołać" }

    return { success: true, message: "Wizyta została odwołana" }
  } catch (error) {
    console.error("deleteAppointment", error)
    return { success: false, message: "Wystąpił problem podczas próby odwołania wizyty" }
  }
}