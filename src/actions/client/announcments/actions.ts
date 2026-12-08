'use server'

import prisma from "@/lib/db"
import { userAuth } from "@/lib/auth"
import { announcementSchema } from "@/lib/schema"

const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się."
const INVALID = "Sprawdź poprawność danych"
const NOT_FOUND = "Nie znaleziono ogłoszenia"
const SERVER_ERROR = "Podczas pobierania danych wystąpił błąd"

type ActionResult = { success: boolean; message: string }

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64

// PROFILE/ANNOUNCEMENTS → add new announcement (only with the user's own car)
export async function addNewAnnouncement(input: unknown): Promise<ActionResult> {
  const parsed = announcementSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { title, category, description, carId, town, district } = parsed.data

  try {
    const car = await prisma.car.findFirst({
      where: { id: carId, clientId: user.id, archived: false },
      select: { id: true },
    })
    if (!car) return { success: false, message: "Nie znaleziono samochodu" }

    await prisma.announcement.create({
      data: { title, description, category, town, district, carId: car.id, clientId: user.id },
      select: { id: true },
    })
    return { success: true, message: "Ogłoszenie zostało dodane" }
  } catch (error) {
    console.error("addNewAnnouncement", error)
    return { success: false, message: "Podczas dodawania ogłoszenia wystąpił błąd" }
  }
}

// PROFILE/ANNOUNCEMENTS → all announcements of the logged-in client
export async function getClientAnnouncements() {
  const user = await userAuth()
  if (!user.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const announcements = await prisma.announcement.findMany({
      where: { clientId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        status: true,
        title: true,
        description: true,
        createdAt: true,
        category: true,
        car: { select: { brand: true, model: true } },
        _count: { select: { offers: true } },
      },
    })

    const data = announcements.map((item) => ({
      id: item.id,
      status: item.status,
      title: item.title,
      description: item.description,
      createdAt: item.createdAt,
      category: item.category,
      brand: item.car?.brand ?? null,
      model: item.car?.model ?? null,
      offersCount: item._count.offers,
    }))

    return { success: true as const, data }
  } catch (error) {
    console.error("getClientAnnouncements", error)
    return { success: false as const, message: SERVER_ERROR }
  }
}

export type ClientAnnouncementListItem = Extract<Awaited<ReturnType<typeof getClientAnnouncements>>, { success: true }>["data"][number]

// PROFILE/ANNOUNCEMENTS/[id] → one announcement, ONLY if it belongs to the logged-in client
export async function getClientAnnouncement(announcementId: unknown) {
  if (!isId(announcementId)) return { success: false as const, message: NOT_FOUND }

  const user = await userAuth()
  if (!user.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const item = await prisma.announcement.findFirst({
      where: { id: announcementId, clientId: user.id },
      select: {
        id: true,
        status: true,
        title: true,
        description: true,
        createdAt: true,
        category: true,
        town: true,
        district: true,
        car: { select: { brand: true, model: true, year: true } },
        client: { select: { name: true, phone: true, email: true, image: true } },
        offers: {
          select: {
            id: true,
            description: true,
            business: {
              select: { id: true, image: true, name: true, town: true, district: true, zipcode: true, street: true },
            },
          },
        },
      },
    })
    if (!item) return { success: false as const, message: NOT_FOUND }

    const data = {
      announcementData: {
        id: item.id,
        status: item.status,
        title: item.title,
        description: item.description,
        createdAt: item.createdAt,
        category: item.category,
        brand: item.car?.brand ?? null,
        model: item.car?.model ?? null,
        year: item.car?.year ?? null,
        town: item.town,
        district: item.district,
      },
      client: item.client,
      announcementOffers: item.offers.map((offer) => ({
        offerId: offer.id,
        description: offer.description,
        id: offer.business.id,
        image: offer.business.image,
        name: offer.business.name,
        town: offer.business.town,
        district: offer.business.district,
        zipcode: offer.business.zipcode,
        street: offer.business.street,
      })),
    }

    return { success: true as const, data }
  } catch (error) {
    console.error("getClientAnnouncement", error)
    return { success: false as const, message: SERVER_ERROR }
  }
}

export type ClientAnnouncementDetails = Extract<Awaited<ReturnType<typeof getClientAnnouncement>>, { success: true }>["data"]

// Shared: change status of the client's OWN, still-open announcement
const changeAnnouncementStatus = async (
  announcementId: unknown,
  status: "canceled" | "closed",
  successMessage: string
): Promise<ActionResult> => {
  if (!isId(announcementId)) return { success: false, message: INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.announcement.updateMany({
      where: { id: announcementId, clientId: user.id, status: "open" },
      data: { status },
    })
    if (result.count === 0) return { success: false, message: "Ogłoszenie nie istnieje lub jest już zamknięte" }

    return { success: true, message: successMessage }
  } catch (error) {
    console.error("changeAnnouncementStatus", status, error)
    return { success: false, message: "Wystąpił problem podczas zmiany statusu ogłoszenia" }
  }
}

// THIS FUNCTION CANCELS ANNOUNCEMENT
export async function cancelAnnouncement(announcementId: unknown) {
  return changeAnnouncementStatus(announcementId, "canceled", "Ogłoszenie zostało usunięte")
}

// THIS FUNCTION CLOSES ANNOUNCEMENT
export async function closeAnnouncement(announcementId: unknown) {
  return changeAnnouncementStatus(announcementId, "closed", "Ogłoszenie zostało zamknięte")
}