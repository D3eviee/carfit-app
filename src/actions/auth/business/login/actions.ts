'use server'
import prisma from "@/lib/db"
import { loginDataSchema } from "@/lib/schema"
import { createBusinessSession } from "@/lib/session"
import { INVALID_CREDENTIALS, isPasswordCorrect } from "@/lib/credentials"

type SignInResult = { success: boolean; message: string }

export async function signInBusiness(input: unknown): Promise<SignInResult> {
  const parsed = loginDataSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: INVALID_CREDENTIALS }

  const { email, password } = parsed.data

  try {
    const business = await prisma.business.findUnique({ where: { email }, select: { id: true, password: true } })
    if (!(await isPasswordCorrect(password, business?.password))) {
      return { success: false, message: INVALID_CREDENTIALS }
    }

    const session = await createBusinessSession(business!)
    if (!session.success) return { success: false, message: "Nie udało się zalogować. Spróbuj ponownie" }

    return { success: true, message: "Zalogowano" }
  } catch (error) {
    console.error("signInBusiness failed:", error)
    return { success: false, message: "Wystąpił problem podczas logowania. Spróbuj ponownie" }
  }
}