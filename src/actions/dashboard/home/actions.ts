'use server'
import prisma from "@/lib/db";
import { businessAuth } from "@/lib/auth";
import { getWarsawCalendarDate, getWarsawDateKey, getWarsawStartOfDay } from "@/utils"

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się."
const FETCH_ERROR = "Wystąpił problem podczas pobierania danych"
const DAY_MS = 24 * 60 * 60 * 1000

// Basic profile data – sidebar and profile page
export async function getBusinessProfile() {
  const auth = await businessAuth()
  if (!auth.success) return { success: false as const, message: "Brak autoryzacji. Zaloguj się." }

  try {
    const data = await prisma.business.findUnique({
      where: { id: auth.id },
      select: { createdAt: true, name: true, email: true, image: true, owner: true, phone: true },
    })

    if (!data) return { success: false as const, message: "Nie znaleziono profilu" }
    return { success: true as const, data }
  } catch (error) {
    console.error("getBusinessProfile", error)
    return { success: false as const, message: "Wystąpił problem podczas pobierania danych" }
  }
}

// DASHBOARD/HOME → today's appointments (Polish day)
export async function getTodayAppointments() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  const now = new Date()
  const dayStart = getWarsawStartOfDay(now)
  // +36h then back to midnight → correct even on 23h/25h DST days
  const dayEnd = getWarsawStartOfDay(new Date(dayStart.getTime() + 1.5 * DAY_MS))

  try {
    // Visits that have already ended are marked as finished
    await prisma.reservation.updateMany({
      where: { businessId: business.id, status: "reserved", reservationEnd: { lte: now } },
      data: { status: "finished" },
    })

    const reservations = await prisma.reservation.findMany({
      where: {
        businessId: business.id,
        status: { not: "canceled" },
        reservationStart: { gte: dayStart, lt: dayEnd },
      },
      select: {
        id: true,
        client: { select: { image: true, name: true, phone: true } },
        clientName: true,
        clientPhone: true,
        clientMessage: true,
        clientCar: true,
        charge: true,
        duration: true,
        reservationStart: true,
        status: true,
        services: { select: { service: { select: { name: true, price: true } } } },
      },
      orderBy: { reservationStart: "asc" },
    })

    const data = reservations.map((reservation) => ({
      appointmentId: reservation.id,
      // Registered client → account data, guest booking → data typed by the business
      clientName: reservation.client?.name ?? reservation.clientName ?? "Klient",
      clientPhone: reservation.client?.phone ?? reservation.clientPhone ?? "",
      clientImage: reservation.client?.image ?? null,
      clientMessage: reservation.clientMessage,
      clientCar: reservation.clientCar,
      reservationStart: reservation.reservationStart,
      duration: reservation.duration,
      charge: reservation.charge,
      status: reservation.status,
      service: reservation.services.map(({ service }) => ({ name: service.name, price: service.price })),
    }))

    return { success: true as const, data }
  } catch (error) {
    console.error("getTodayAppointments", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

type ChartDay = { day: string; visits: number; cancelled: number }

const WEEKDAY_LABEL = new Intl.DateTimeFormat("pl-PL", { weekday: "long", timeZone: "UTC" })

// DASHBOARD/HOME → visits per day for this month and this week (Mon–Sun), Polish time
export async function getVisitChartData() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  const today = getWarsawCalendarDate()
  const year = today.getUTCFullYear()
  const month = today.getUTCMonth()
  const dayOfMonth = today.getUTCDate()
  const dayAt = (day: number) => new Date(Date.UTC(year, month, day, 12)) // handles month overflow

  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const mondayOffset = (today.getUTCDay() + 6) % 7

  const monthDays = Array.from({ length: daysInMonth }, (_, i) => dayAt(i + 1))
  const weekDays = Array.from({ length: 7 }, (_, i) => dayAt(dayOfMonth - mondayOffset + i))

  const firstDay = Math.min(monthDays[0].getTime(), weekDays[0].getTime())
  const lastDay = Math.max(monthDays[daysInMonth - 1].getTime(), weekDays[6].getTime())
  const rangeStart = getWarsawStartOfDay(new Date(firstDay))
  const rangeEnd = getWarsawStartOfDay(new Date(lastDay + DAY_MS))

  try {
    const reservations = await prisma.reservation.findMany({
      where: { businessId: business.id, reservationStart: { gte: rangeStart, lt: rangeEnd } },
      select: { reservationStart: true, status: true },
    })

    const countsByDay = new Map<string, { visits: number; cancelled: number }>()
    for (const { reservationStart, status } of reservations) {
      const key = getWarsawDateKey(reservationStart)
      const counts = countsByDay.get(key) ?? { visits: 0, cancelled: 0 }
      if (status === "canceled") counts.cancelled++
      else counts.visits++
      countsByDay.set(key, counts)
    }

    const toChartDay = (date: Date, label: string): ChartDay => ({
      day: label,
      ...(countsByDay.get(getWarsawDateKey(date)) ?? { visits: 0, cancelled: 0 }),
    })

    return {
      success: true as const,
      data: {
        month: monthDays.map((date) => toChartDay(date, String(date.getUTCDate()))),
        week: weekDays.map((date) => toChartDay(date, WEEKDAY_LABEL.format(date))),
      },
    }
  } catch (error) {
    console.error("getVisitChartData", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/HOME → most booked services this week (Monday 00:00 Polish time → now)
export async function getServicesChartData() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  const today = getWarsawCalendarDate()
  const mondayOffset = (today.getUTCDay() + 6) % 7
  const monday = new Date(today.getTime() - mondayOffset * DAY_MS)
  const weekStart = getWarsawStartOfDay(monday)

  try {
    const reservations = await prisma.reservation.findMany({
      where: {
        businessId: business.id,
        status: { not: "canceled" },
        reservationStart: { gte: weekStart, lte: new Date() },
      },
      select: { services: { select: { service: { select: { name: true } } } } },
    })

    const counts = new Map<string, number>()
    for (const reservation of reservations) {
      for (const { service } of reservation.services) {
        counts.set(service.name, (counts.get(service.name) ?? 0) + 1)
      }
    }

    const data = [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)

    return { success: true as const, data }
  } catch (error) {
    console.error("getServicesChartData", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/SETTINGS → business data (never the password hash)
export async function getSettingsBusinessData() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const data = await prisma.business.findUnique({
      where: { id: business.id },
      select: {
        email: true,
        image: true,
        description: true,
        name: true,
        owner: true,
        phone: true,
        street: true,
        district: true,
        town: true,
        zipcode: true,
        facebookUrl: true,
        instagramUrl: true,
        websiteUrl: true,
      },
    })

    if (!data) return { success: false as const, message: FETCH_ERROR }
    return { success: true as const, data }
  } catch (error) {
    console.error("getSettingsBusinessData", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/APPOINTMENTS → cancel – only this business's own, still upcoming visits
export async function cancelAppointment(appointmentId: unknown) {
  if (typeof appointmentId !== "string" || !UUID_RE.test(appointmentId)) {
    return { success: false as const, message: "Nieprawidłowa wizyta" }
  }

  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const { count } = await prisma.reservation.updateMany({
      where: { id: appointmentId, businessId: business.id, status: "reserved" },
      data: { status: "canceled" },
    })

    if (count === 0) return { success: false as const, message: "Nie można odwołać tej wizyty" }
    return { success: true as const, message: "Wizyta została odwołana" }
  } catch (error) {
    console.error("cancelAppointment", error)
    return { success: false as const, message: "Wystąpił błąd podczas próby anulowania wizyty" }
  }
}