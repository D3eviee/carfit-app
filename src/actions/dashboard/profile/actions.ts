'use server'
import bcrypt from "bcryptjs"
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"
import { deleteImageFromS3, uploadToS3 } from "@/lib/s3"
import { isUniqueViolation } from "@/lib/prisma-errors"
import { changePasswordSchema, dashboardProfileEditPersonalData } from "@/lib/schema"
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/utils"
import { logout } from "@/actions/auth/logout/actions"

const S3_PUBLIC_URL = "https://carfitapp.s3.eu-north-1.amazonaws.com"
const UNAUTHORIZED = "Brak dostępu. Zaloguj się"

type ActionResult = { success: boolean; message: string }

// S3 failures must not break the user's action – log and move on
const safeDeleteFromS3 = async (url: string) => {
  try {
    await deleteImageFromS3(url)
  } catch (error) {
    console.error("deleteImageFromS3 failed:", url, error)
  }
}

// DASHBOARD/PROFILE → owner, email, phone
export async function updateDashboardProfileData(input: unknown): Promise<ActionResult> {
  const parsed = dashboardProfileEditPersonalData.safeParse(input)
  if (!parsed.success) return { success: false, message: "Sprawdź poprawność danych w formularzu" }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const { owner, email, phone } = parsed.data

  try {
    const [emailOwner, phoneOwner] = await Promise.all([
      prisma.business.findUnique({ where: { email }, select: { id: true } }),
      prisma.business.findUnique({ where: { phone }, select: { id: true } }),
    ])
    if (emailOwner && emailOwner.id !== business.id) return { success: false, message: "Konto z tym adresem email już istnieje" }
    if (phoneOwner && phoneOwner.id !== business.id) return { success: false, message: "Konto z tym numerem telefonu już istnieje" }

    await prisma.business.update({
      where: { id: business.id },
      data: { owner, email, phone },
      select: { id: true },
    })

    return { success: true, message: "Dane zostały zapisane" }
  } catch (error) {
    if (isUniqueViolation(error)) return { success: false, message: "Ten email lub numer telefonu jest już zajęty" }
    console.error("updateDashboardProfileData", error)
    return { success: false, message: "Wystąpił problem podczas zapisywania danych" }
  }
}

// DASHBOARD/PROFILE → upload a new profile photo (old one is removed from S3)
export async function uploadNewDashboardProfileImage(formData: FormData): Promise<ActionResult & { data?: string }> {
  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const file = formData.get("image")
  if (!(file instanceof File) || file.size === 0) return { success: false, message: "Brak pliku" }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return { success: false, message: "Dozwolone są tylko pliki .jpg i .png" }
  if (file.size > MAX_IMAGE_BYTES) return { success: false, message: "Zdjęcie może mieć maksymalnie 5 MB" }

  try {
    const current = await prisma.business.findUnique({ where: { id: business.id }, select: { image: true } })

    const { error, key } = await uploadToS3({ file, userId: business.id })
    if (error) return { success: false, message: "Wystąpił problem podczas przesyłania pliku na serwer" }

    const image = `${S3_PUBLIC_URL}/${key}`
    await prisma.business.update({ where: { id: business.id }, data: { image }, select: { id: true } })

    if (current?.image) await safeDeleteFromS3(current.image)

    return { success: true, message: "Zdjęcie zostało zmienione", data: image }
  } catch (error) {
    console.error("uploadNewDashboardProfileImage", error)
    return { success: false, message: "Wystąpił problem podczas przesyłania pliku na serwer" }
  }
}

// DASHBOARD/PROFILE → delete the CURRENT business's photo (URL comes from the database, never from the browser)
export async function deleteDashboardProfileImage(): Promise<ActionResult> {
  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    const current = await prisma.business.findUnique({ where: { id: business.id }, select: { image: true } })
    if (!current?.image) return { success: false, message: "Brak zdjęcia do usunięcia" }

    await prisma.business.update({ where: { id: business.id }, data: { image: null }, select: { id: true } })
    await safeDeleteFromS3(current.image)

    return { success: true, message: "Zdjęcie zostało usunięte" }
  } catch (error) {
    console.error("deleteDashboardProfileImage", error)
    return { success: false, message: "Wystąpił problem podczas usuwania zdjęcia" }
  }
}

// DASHBOARD/PROFILE → change password
export async function changeDashboardProfilePassword(input: unknown): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: "Wypełnij pola poprawnie" }

  const auth = await businessAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  const { currentPassword, newPassword } = parsed.data

  try {
    const business = await prisma.business.findUnique({ where: { id: auth.id }, select: { password: true } })
    if (!business) return { success: false, message: "Nie znaleziono konta" }

    if (!(await bcrypt.compare(currentPassword, business.password))) {
      return { success: false, message: "Aktualne hasło jest nieprawidłowe" }
    }
    if (await bcrypt.compare(newPassword, business.password)) {
      return { success: false, message: "Nowe hasło nie może być takie samo jak aktualne" }
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await prisma.business.update({ where: { id: auth.id }, data: { password: hashedPassword }, select: { id: true } })

    return { success: true, message: "Hasło zostało zmienione" }
  } catch (error) {
    console.error("changeDashboardProfilePassword", error)
    return { success: false, message: "Wystąpił problem podczas zmiany hasła" }
  }
}

// DASHBOARD/PROFILE → delete the business account
export async function deleteBusinessAccount(): Promise<ActionResult> {
  const auth = await businessAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  try {
    const business = await prisma.business.findUnique({ where: { id: auth.id }, select: { image: true } })

    await prisma.business.delete({ where: { id: auth.id } })
    await logout()
    if (business?.image) await safeDeleteFromS3(business.image)

    return { success: true, message: "Twoje konto zostało usunięte" }
  } catch (error) {
    console.error("deleteBusinessAccount", error)
    return { success: false, message: "Wystąpił problem podczas usuwania konta" }
  }
}