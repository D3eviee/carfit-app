'use server'
import bcrypt from "bcryptjs"
import prisma from "@/lib/db"
import { userAuth } from "@/lib/auth"
import { deleteImageFromS3, uploadToS3 } from "@/lib/s3"
import { isUniqueViolation } from "@/lib/prisma-errors"
import { addNewCarSchema, changeClientProfileData, changePasswordSchema } from "@/lib/schema"
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/utils"
import { logout } from "@/actions/auth/logout/actions"

const S3_PUBLIC_URL = "https://carfitapp.s3.eu-north-1.amazonaws.com"
const UNAUTHORIZED = "Brak dostępu. Zaloguj się"
const INVALID = "Sprawdź poprawność danych w formularzu"

type ActionResult = { success: boolean; message: string }

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64

// S3 failures must not break the user's action – log and move on
const safeDeleteFromS3 = async (url: string) => {
  try {
    await deleteImageFromS3(url)
  } catch (error) {
    console.error("deleteImageFromS3 failed:", url, error)
  }
}

// PROFILE → profile data + active cars
export async function getClientProfileData() {
  const user = await userAuth()
  if (!user.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const client = await prisma.client.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        email: true,
        image: true,
        name: true,
        phone: true,
        createdAt: true,
        cars: {
          where: { archived: false },
          select: { id: true, brand: true, model: true, year: true },
          orderBy: { year: "desc" },
        },
      },
    })
    if (!client) return { success: false as const, message: "Nie znaleziono konta" }

    return { success: true as const, data: client }
  } catch (error) {
    console.error("getClientProfileData", error)
    return { success: false as const, message: "Wystąpił problem podczas pobierania danych" }
  }
}

export type ClientProfile = Extract<Awaited<ReturnType<typeof getClientProfileData>>, { success: true }>["data"]
export type ClientCar = ClientProfile["cars"][number]

// PROFILE → name, email, phone
export async function updateClientProfileData(input: unknown): Promise<ActionResult> {
  const parsed = changeClientProfileData.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { name, email, phone } = parsed.data

  try {
    const [emailOwner, phoneOwner] = await Promise.all([
      prisma.client.findUnique({ where: { email }, select: { id: true } }),
      prisma.client.findUnique({ where: { phone }, select: { id: true } }),
    ])
    if (emailOwner && emailOwner.id !== user.id) return { success: false, message: "Konto z tym adresem email już istnieje" }
    if (phoneOwner && phoneOwner.id !== user.id) return { success: false, message: "Konto z tym numerem telefonu już istnieje" }

    await prisma.client.update({
      where: { id: user.id },
      data: { name, email, phone },
      select: { id: true },
    })

    return { success: true, message: "Zapisano zmiany" }
  } catch (error) {
    if (isUniqueViolation(error)) return { success: false, message: "Ten email lub numer telefonu jest już zajęty" }
    console.error("updateClientProfileData", error)
    return { success: false, message: "Wystąpił problem podczas zapisywania danych" }
  }
}

// PROFILE → change password
export async function changeClientPassword(input: unknown): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: "Wypełnij pola poprawnie" }

  const auth = await userAuth()
  if (!auth.success) return { success: false, message: UNAUTHORIZED }

  const { currentPassword, newPassword } = parsed.data

  try {
    const client = await prisma.client.findUnique({ where: { id: auth.id }, select: { password: true } })
    if (!client) return { success: false, message: "Nie znaleziono użytkownika" }

    if (!(await bcrypt.compare(currentPassword, client.password))) {
      return { success: false, message: "Aktualne hasło jest nieprawidłowe" }
    }
    if (await bcrypt.compare(newPassword, client.password)) {
      return { success: false, message: "Nowe hasło nie może być takie samo jak aktualne" }
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await prisma.client.update({ where: { id: auth.id }, data: { password: hashedPassword }, select: { id: true } })

    return { success: true, message: "Hasło zostało zmienione" }
  } catch (error) {
    console.error("changeClientPassword", error)
    return { success: false, message: "Wystąpił problem serwera podczas zmiany hasła" }
  }
}

// PROFILE → upload a new profile photo (old one is removed from S3)
export async function uploadNewClientProfileImage(formData: FormData): Promise<ActionResult> {
  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const file = formData.get("image")
  if (!(file instanceof File) || file.size === 0) return { success: false, message: "Brak pliku" }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return { success: false, message: "Dozwolone są tylko pliki .jpg i .png" }
  if (file.size > MAX_IMAGE_BYTES) return { success: false, message: "Zdjęcie może mieć maksymalnie 5 MB" }

  try {
    const current = await prisma.client.findUnique({ where: { id: user.id }, select: { image: true } })

    const { error, key } = await uploadToS3({ file, userId: user.id })
    if (error) return { success: false, message: "Wystąpił problem podczas przesyłania pliku na serwer" }

    await prisma.client.update({ where: { id: user.id }, data: { image: `${S3_PUBLIC_URL}/${key}` }, select: { id: true } })

    if (current?.image) await safeDeleteFromS3(current.image)

    return { success: true, message: "Zdjęcie zostało zmienione" }
  } catch (error) {
    console.error("uploadNewClientProfileImage", error)
    return { success: false, message: "Wystąpił problem podczas przesyłania pliku na serwer" }
  }
}

// PROFILE → delete the CURRENT client's photo (URL comes from the database, never from the browser)
export async function deleteClientProfileImage(): Promise<ActionResult> {
  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  try {
    const current = await prisma.client.findUnique({ where: { id: user.id }, select: { image: true } })
    if (!current?.image) return { success: false, message: "Brak zdjęcia do usunięcia" }

    await prisma.client.update({ where: { id: user.id }, data: { image: null }, select: { id: true } })
    await safeDeleteFromS3(current.image)

    return { success: true, message: "Zdjęcie zostało usunięte" }
  } catch (error) {
    console.error("deleteClientProfileImage", error)
    return { success: false, message: "Wystąpił problem podczas usuwania zdjęcia" }
  }
}

// PROFILE → delete the client account
export async function deleteClientAccount(): Promise<ActionResult> {
  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  try {
    const client = await prisma.client.findUnique({ where: { id: user.id }, select: { image: true } })

    await prisma.client.delete({ where: { id: user.id }, select: { id: true } })
    await logout()
    if (client?.image) await safeDeleteFromS3(client.image)

    return { success: true, message: "Twoje konto zostało usunięte" }
  } catch (error) {
    console.error("deleteClientAccount", error)
    return { success: false, message: "Wystąpił problem podczas usuwania konta" }
  }
}

// PROFILE → add car
export async function addClientCar(input: unknown): Promise<ActionResult> {
  const parsed = addNewCarSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { brand, model, year } = parsed.data

  try {
    await prisma.car.create({
      data: { clientId: user.id, brand, model, year: Number(year) },
      select: { id: true },
    })
    return { success: true, message: "Pojazd został dodany" }
  } catch (error) {
    console.error("addClientCar", error)
    return { success: false, message: "Wystąpił problem podczas dodawania pojazdu" }
  }
}

// PROFILE → edit OWN car
export async function updateClientCar(carId: unknown, input: unknown): Promise<ActionResult> {
  const parsed = addNewCarSchema.safeParse(input)
  if (!isId(carId) || !parsed.success) return { success: false, message: parsed.error?.issues[0]?.message ?? INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  const { brand, model, year } = parsed.data

  try {
    const result = await prisma.car.updateMany({
      where: { id: carId, clientId: user.id, archived: false },
      data: { brand, model, year: Number(year) },
    })
    if (result.count === 0) return { success: false, message: "Nie znaleziono pojazdu" }

    return { success: true, message: "Zapisano zmiany" }
  } catch (error) {
    console.error("updateClientCar", error)
    return { success: false, message: "Wystąpił problem podczas zapisywania informacji" }
  }
}

// PROFILE → delete (archive) OWN car
export async function deleteClientCar(carId: unknown): Promise<ActionResult> {
  if (!isId(carId)) return { success: false, message: INVALID }

  const user = await userAuth()
  if (!user.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.car.updateMany({
      where: { id: carId, clientId: user.id, archived: false },
      data: { archived: true },
    })
    if (result.count === 0) return { success: false, message: "Nie znaleziono pojazdu" }

    return { success: true, message: "Pojazd został usunięty" }
  } catch (error) {
    console.error("deleteClientCar", error)
    return { success: false, message: "Wystąpił problem podczas usuwania pojazdu" }
  }
}