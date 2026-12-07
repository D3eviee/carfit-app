'use server'
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"
import { deleteImageFromS3 } from "@/lib/s3"
import { sortScheduleByDay } from "@/utils"
import { MIN_GALLERY_IMAGES, MIN_SERVICES } from "@/lib/constants/visibility"
import {
  businessNameSchema,
  businessSocialLinksSchema,
  locationSettingsSchema,
  workingDaysUpdateSchema,
} from "@/lib/schema"

const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się"
const INVALID = "Sprawdź poprawność danych"
const SAVE_ERROR = "Wystąpił problem podczas zapisywania zmian"
const FETCH_ERROR = "Wystąpił problem podczas pobierania danych"

type ActionResult = { success: boolean; message: string }

// DASHBOARD/SETTINGS/BUSINESS → business name
export async function editBusinessName(input: unknown): Promise<ActionResult> {
  const parsed = businessNameSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    await prisma.business.update({
      where: { id: business.id },
      data: { name: parsed.data.businessName },
      select: { id: true },
    })
    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("editBusinessName", error)
    return { success: false, message: SAVE_ERROR }
  }
}

// DASHBOARD/SETTINGS/BUSINESS → address
export async function updateBusinessLocation(input: unknown): Promise<ActionResult> {
  const parsed = locationSettingsSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    await prisma.business.update({ where: { id: business.id }, data: parsed.data, select: { id: true } })
    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("updateBusinessLocation", error)
    return { success: false, message: SAVE_ERROR }
  }
}

// DASHBOARD/SETTINGS/BUSINESS → social links
export async function updateBusinessSocialMediaLinks(input: unknown): Promise<ActionResult> {
  const parsed = businessSocialLinksSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    await prisma.business.update({ where: { id: business.id }, data: parsed.data, select: { id: true } })
    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("updateBusinessSocialMediaLinks", error)
    return { success: false, message: SAVE_ERROR }
  }
}

// DASHBOARD/SETTINGS/WORKING-DAYS → current hours, Monday → Sunday
export async function getBusinessWorkingHours() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const days = await prisma.workingDay.findMany({
      where: { serviceId: business.id },
      select: { dayOfWeek: true, isOpen: true, open: true, close: true },
    })
    return { success: true as const, data: sortScheduleByDay(days) }
  } catch (error) {
    console.error("getBusinessWorkingHours", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/SETTINGS/WORKING-DAYS → save hours (all days in one transaction)
export async function updateBusinessWorkingHours(input: unknown): Promise<ActionResult> {
  const parsed = workingDaysUpdateSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }
  }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    await prisma.$transaction(
      parsed.data.map(({ dayOfWeek, isOpen, open, close }) =>
        prisma.workingDay.update({
          where: { serviceId_dayOfWeek: { serviceId: business.id, dayOfWeek } },
          data: { isOpen, open, close },
          select: { id: true },
        })
      )
    )
    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("updateBusinessWorkingHours", error)
    return { success: false, message: "Wystąpił problem podczas aktualizacji godzin pracy" }
  }
}

// DASHBOARD/SETTINGS/GALLERY → this business's photos
export async function getBusinessGalleryImages() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const data = await prisma.image.findMany({
      where: { businessId: business.id },
      select: { id: true, photoUrl: true },
      orderBy: { priority: "asc" },
    })
    return { success: true as const, data }
  } catch (error) {
    console.error("getBusinessGalleryImages", error)
    return { success: false as const, message: "Wystąpił problem podczas pobierania zdjęć" }
  }
}

// DASHBOARD/SETTINGS/GALLERY → delete ONE OF THIS BUSINESS'S photos (row + S3 file)
export async function deleteBusinessGalleryImage(photoId: unknown): Promise<ActionResult> {
  if (typeof photoId !== "string" || photoId.length === 0) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    const image = await prisma.image.findFirst({
      where: { id: photoId, businessId: business.id },
      select: { id: true, photoUrl: true },
    })
    if (!image) return { success: false, message: "Nie znaleziono zdjęcia" }

    await prisma.image.delete({ where: { id: image.id }, select: { id: true } })

    try {
      await deleteImageFromS3(image.photoUrl)
    } catch (error) {
      console.error("deleteImageFromS3 failed:", image.photoUrl, error)
    }

    return { success: true, message: "Usunięto" }
  } catch (error) {
    console.error("deleteBusinessGalleryImage", error)
    return { success: false, message: "Wystąpił problem podczas usuwania zdjęcia" }
  }
}

// DASHBOARD/SETTINGS/VISIBILITY → photo count, service count, current state
export async function getDataForPublicityCheck() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const result = await prisma.business.findUnique({
      where: { id: business.id },
      select: {
        isPublic: true,
        _count: { select: { images: true, services: { where: { archived: false } } } },
      },
    })
    if (!result) return { success: false as const, message: FETCH_ERROR }

    return {
      success: true as const,
      data: { imageCount: result._count.images, serviceCount: result._count.services, isPublic: result.isPublic },
    }
  } catch (error) {
    console.error("getDataForPublicityCheck", error)
    return { success: false as const, message: FETCH_ERROR }
  }
}

// DASHBOARD/SETTINGS/VISIBILITY → set (not toggle) the state; publishing requires the minimum setup
export async function setBusinessPublic(isPublic: unknown) {
  if (typeof isPublic !== "boolean") return { success: false as const, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    if (isPublic) {
      const counts = await prisma.business.findUnique({
        where: { id: business.id },
        select: { _count: { select: { images: true, services: { where: { archived: false } } } } },
      })
      if (!counts || counts._count.images < MIN_GALLERY_IMAGES || counts._count.services < MIN_SERVICES) {
        return { success: false as const, message: "Uzupełnij galerię i usługi, aby opublikować serwis" }
      }
    }

    const result = await prisma.business.update({
      where: { id: business.id },
      data: { isPublic },
      select: { isPublic: true },
    })
    return { success: true as const, isPublic: result.isPublic }
  } catch (error) {
    console.error("setBusinessPublic", error)
    return { success: false as const, message: "Wystąpił problem podczas zmiany statusu serwisu" }
  }
}