'use server'
import prisma from "@/lib/db"
import { loginDataSchema } from "@/lib/schema"
import { createClientSession } from "@/lib/session"
import { INVALID_CREDENTIALS, isPasswordCorrect } from "@/lib/credentials"

type SignInResult = { success: boolean; message: string }

export async function signInUser(input: unknown): Promise<SignInResult> {
    const parsed = loginDataSchema.safeParse(input)
    if (!parsed.success) return { success: false, message: INVALID_CREDENTIALS }

    const { email, password } = parsed.data
    
    try {
        const client = await prisma.client.findUnique({ where: { email }, select: { id: true, password: true } })
        if (!(await isPasswordCorrect(password, client?.password))) {
            return { success: false, message: INVALID_CREDENTIALS }
        }

        const session = await createClientSession(client!)
        if (!session.success) return { success: false, message: "Nie udało się zalogować. Spróbuj ponownie" }

        return { success: true, message: "Zalogowano" }  
    } catch (error) {
        console.error("signInUser failed:", error)
        return { success: false, message: "Wystąpił problem podczas logowania. Spróbuj ponownie" }
    }
}