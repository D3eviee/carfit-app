'use server'
import bcrypt from "bcryptjs"
import { z } from "zod"
import prisma from "@/lib/db"
import { createBusinessSession } from "@/lib/session"
import { businessAccountSchema, workingDaysSchema } from "@/lib/schema"

type AvailabilityResult = { isAvailable: boolean; message?: string }

export type CreateBusinessAccountResult = {
  success: boolean
  code?: "INVALID" | "TAKEN" | "SESSION_FAILED" | "SERVER_ERROR"
  message: string
}

const REGISTRATION_ERROR = "Wystąpił problem podczas rejestracji. Spróbuj ponownie"

const emailInput = z.string().trim().toLowerCase().email()
const phoneInput = z
  .string()
  .transform((value) => value.replace(/\s/g, ""))
  .refine((value) => /^\d{9}$/.test(value))

// Prisma "unique constraint failed" – e.g. two sign-ups with the same email at the same moment
const isUniqueViolation = (error: unknown) =>
  typeof error === "object" && error !== null && "code" in error && error.code === "P2002"

export async function isBusinessEmailAvailable(email: unknown): Promise<AvailabilityResult> {
  const parsed = emailInput.safeParse(email)
  if (!parsed.success) return { isAvailable: false, message: "Nieprawidłowy adres email" }

  try {
    const existing = await prisma.business.findUnique({ where: { email: parsed.data }, select: { id: true } })
    if (existing) return { isAvailable: false, message: "Konto z tym adresem email już istnieje" }
    return { isAvailable: true }
  } catch (error) {
    console.error("isBusinessEmailAvailable", error)
    return { isAvailable: false, message: REGISTRATION_ERROR }
  }
}

export async function isBusinessPhoneAvailable(phone: unknown): Promise<AvailabilityResult> {
  const parsed = phoneInput.safeParse(phone)
  if (!parsed.success) return { isAvailable: false, message: "Numer telefonu musi składać się z 9 cyfr" }

  try {
    const existing = await prisma.business.findUnique({ where: { phone: parsed.data }, select: { id: true } })
    if (existing) return { isAvailable: false, message: "Serwis z tym numerem telefonu już istnieje" }
    return { isAvailable: true }
  } catch (error) {
    console.error("isBusinessPhoneAvailable", error)
    return { isAvailable: false, message: REGISTRATION_ERROR }
  }
}

export async function createBusinessAccount(
  onboardingInput: unknown,
  workingDaysInput: unknown
): Promise<CreateBusinessAccountResult> {
  const account = businessAccountSchema.safeParse(onboardingInput)
  const workingDays = workingDaysSchema.safeParse(workingDaysInput)

  if (!account.success || !workingDays.success) {
    return { success: false, code: "INVALID", message: "Podane dane nie spełniają wymagań" }
  }

  const data = account.data

  try {
    const hashedPassword = await bcrypt.hash(data.password, 10)

    // Business + working days in ONE query – both are saved or neither is
    const business = await prisma.business.create({
      data: {
        email: data.email,
        password: hashedPassword,
        name: data.businessName,
        category: data.businessCategory,
        phone: data.businessPhone,
        owner: data.businessOwner,
        town: data.businessTown,
        zipcode: data.businessZipcode,
        district: data.businessDistrict,
        street: data.businessStreet,
        description: data.businessDescription,
        facebookUrl: "",
        instagramUrl: "",
        websiteUrl: "",
        workingDays: {
          create: workingDays.data.map(({ dayOfWeek, isOpen, open, close }) => ({ dayOfWeek, isOpen, open, close })),
        },
      },
    })

    const session = await createBusinessSession(business)
    if (!session.success) {
      return { success: false, code: "SESSION_FAILED", message: "Twoje konto zostało utworzone. Zaloguj się, aby kontynuować" }
    }

    return { success: true, message: "Twoje konto zostało utworzone" }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { success: false, code: "TAKEN", message: "Konto z tym adresem email lub numerem telefonu już istnieje" }
    }
    console.error("createBusinessAccount failed:", error)
    return { success: false, code: "SERVER_ERROR", message: "Wystąpił problem podczas tworzenia konta. Spróbuj ponownie" }
  }
}