import "server-only"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import { BUSINESS_COOKIE, CLIENT_COOKIE } from "./session"

export type AuthResult =
  | { success: true; id: string }
  | { success: false; message: string }

export type AuthRole =
  | { role: "CLIENT"; id: string }
  | { role: "BUSINESS"; id: string }
  | { role: "NONAUTHORIZED"; id: "" }

const verifyTokenCookie = async (cookieName: string): Promise<AuthResult> => {
  const cookieStore = await cookies()
  const token = cookieStore.get(cookieName)?.value
  if (!token) return { success: false, message: "Odmowa dostępu. Użytkownik niezalogowany" }

  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error("JWT_SECRET is not defined in environment variables.")

  try {
    const decoded = jwt.verify(token, secret) as jwt.JwtPayload
    if (typeof decoded.id !== "string") return { success: false, message: "Nieprawidłowy token" }
    return { success: true, id: decoded.id }
  } catch {
    return { success: false, message: "Sesja wygasła. Zaloguj się ponownie" }
  }
}

export const userAuth = () => verifyTokenCookie(CLIENT_COOKIE)
export const businessAuth = () => verifyTokenCookie(BUSINESS_COOKIE)

export const authRole = async (): Promise<AuthRole> => {
  const [user, business] = await Promise.all([userAuth(), businessAuth()])

  if (user.success) return { role: "CLIENT", id: user.id }
  if (business.success) return { role: "BUSINESS", id: business.id }
  return { role: "NONAUTHORIZED", id: "" }
}