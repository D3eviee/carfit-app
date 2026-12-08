'use server'
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"
import { offerSchema } from "@/lib/schema"

const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się."
const INVALID = "Sprawdź poprawność danych"
const NOT_PUBLIC = "Aby wysyłać oferty, twój serwis musi być publiczny"
const OFFER_NOT_FOUND = "Nie znaleziono oferty"

type ActionResult = { success: boolean; message: string }

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64

const isPublicBusiness = async (businessId: string) => {
  const business = await prisma.business.findUnique({ where: { id: businessId }, select: { isPublic: true } })
  return business?.isPublic === true
}

// DASHBOARD/LISTINGS → open announcements (+ this business's offer). Only public businesses see them.
export async function getListings() {
  const auth = await businessAuth()
  if (!auth.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    if (!(await isPublicBusiness(auth.id))) return { success: true as const, isPublic: false, data: [] }

    const announcements = await prisma.announcement.findMany({
      where: { status: "open" },
      orderBy: { createdAt: "desc" },
      take: 200,
      select: {
        id: true,
        title: true,
        description: true,
        createdAt: true,
        category: true,
        town: true,
        district: true,
        car: { select: { brand: true, model: true } },
        client: { select: { name: true, phone: true } },
        offers: { where: { businessId: auth.id }, select: { id: true, description: true }, take: 1 },
      },
    })

    const data = announcements.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      createdAt: item.createdAt,
      category: item.category,
      town: item.town,
      district: item.district,
      brand: item.car?.brand ?? null,
      model: item.car?.model ?? null,
      clientName: item.client.name,
      clientPhone: item.client.phone,
      offerId: item.offers[0]?.id ?? null,
      offerDescription: item.offers[0]?.description ?? null,
    }))

    return { success: true as const, isPublic: true, data }
  } catch (error) {
    console.error("getListings", error)
    return { success: false as const, message: "Wystąpił problem z serwerem, proszę spróbuj później" }
  }
}

export type Listing = Extract<Awaited<ReturnType<typeof getListings>>, { success: true }>["data"][number]

// DASHBOARD/LISTINGS → send an offer (one per announcement)
export async function addServiceOffer(announcementId: unknown, offer: unknown): Promise<ActionResult> {
  const parsed = offerSchema.safeParse({ offer })
  if (!isId(announcementId) || !parsed.success) return { success: false, message: parsed.error?.issues[0]?.message ?? INVALID }

  const auth = await businessAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  try {
    if (!(await isPublicBusiness(auth.id))) return { success: false, message: NOT_PUBLIC }

    const announcement = await prisma.announcement.findFirst({
      where: { id: announcementId, status: "open" },
      select: { id: true },
    })
    if (!announcement) return { success: false, message: "Ogłoszenie nie jest już dostępne" }

    const existing = await prisma.offer.findFirst({
      where: { announcementId, businessId: auth.id },
      select: { id: true },
    })
    if (existing) return { success: false, message: "Oferta do tego ogłoszenia została już wysłana" }

    await prisma.offer.create({
      data: { businessId: auth.id, announcementId, description: parsed.data.offer },
      select: { id: true },
    })
    return { success: true, message: "Oferta została wysłana" }
  } catch (error) {
    console.error("addServiceOffer", error)
    return { success: false, message: "Wystąpił problem podczas wysyłania oferty" }
  }
}

// DASHBOARD/LISTINGS → edit OWN offer on a still-open announcement
export async function updateServiceOffer(offerId: unknown, offer: unknown): Promise<ActionResult> {
  const parsed = offerSchema.safeParse({ offer })
  if (!isId(offerId) || !parsed.success) return { success: false, message: parsed.error?.issues[0]?.message ?? INVALID }

  const auth = await businessAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.offer.updateMany({
      where: { id: offerId, businessId: auth.id, announcement: { status: "open" } },
      data: { description: parsed.data.offer },
    })
    if (result.count === 0) return { success: false, message: OFFER_NOT_FOUND }

    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("updateServiceOffer", error)
    return { success: false, message: "Wystąpił problem podczas aktualizacji oferty" }
  }
}

// DASHBOARD/LISTINGS → delete OWN offer
export async function deleteServiceOffer(offerId: unknown): Promise<ActionResult> {
  if (!isId(offerId)) return { success: false, message: INVALID }

  const auth = await businessAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.offer.deleteMany({ where: { id: offerId, businessId: auth.id } })
    if (result.count === 0) return { success: false, message: OFFER_NOT_FOUND }

    return { success: true, message: "Oferta została usunięta" }
  } catch (error) {
    console.error("deleteServiceOffer", error)
    return { success: false, message: "Wystąpił problem podczas usuwania oferty" }
  }
}