'use server'
import bcrypt from "bcryptjs"
import prisma from "@/lib/db"
import { createClientSession } from "@/lib/session"
import { clientOnboardingData } from "@/lib/schema"
import { isUniqueViolation } from "@/lib/prisma-errors"

type CreateClientProfileResult = { success: boolean; message: string }

export async function createClientProfile(input: unknown): Promise<CreateClientProfileResult> {
    const parsed = clientOnboardingData.safeParse(input)
    if (!parsed.success) return { success: false, message: "Wpisane dane nie spełniają wymagań" }
    
    const { name, email, phone, password } = parsed.data
    
    try {
        const [emailTaken, phoneTaken] = await Promise.all([
            prisma.client.findUnique({ where: { email }, select: { id: true } }),
            prisma.client.findUnique({ where: { phone }, select: { id: true } }),
        ])
        
        if (emailTaken) return { success: false, message: "Użytkownik z tym adresem e-mail już istnieje" }
        if (phoneTaken) return { success: false, message: "Użytkownik z tym numerem telefonu już istnieje" }
        
        const hashedPassword = await bcrypt.hash(password, 10)

        const client = await prisma.client.create({
            data: { name, email, phone, password: hashedPassword },
            select: { id: true },
        })

        const session = await createClientSession(client)
        if (!session.success) return { success: false, message: "Konto zostało utworzone." }
        
        return { success: true, message: "Twoje konto zostało utworzone" }
    } catch (error) {
        if (isUniqueViolation(error)) return { success: false, message: "Użytkownik z tym adresem e-mail lub numerem telefonu już istnieje" }
        console.error("createClientProfile failed:", error)
        return { success: false, message: "Wystąpił problem podczas tworzenia konta. Spróbuj ponownie" }
    }
}