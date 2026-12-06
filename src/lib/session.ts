import "server-only"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 7 days, in seconds

// Single source of truth – import these wherever the cookies are read or deleted
export const CLIENT_COOKIE = "ClientToken"
export const BUSINESS_COOKIE = "BusinessToken"

type SessionSubject = { id: string }

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error("JWT_SECRET is not defined in environment variables.")
  return secret
}

const setSessionCookie = async (cookieName: string, otherCookieName: string, subject: SessionSubject) => {
  // Only the id goes into the token – never email, phone or password hash
  const token = jwt.sign({ id: subject.id }, getJwtSecret(), { expiresIn: SESSION_MAX_AGE })

  const cookieStore = await cookies()
  cookieStore.delete(otherCookieName) // one role at a time
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  })

  return { success: true }
}

export const createClientSession = (client: SessionSubject) => setSessionCookie(CLIENT_COOKIE, BUSINESS_COOKIE, client)
export const createBusinessSession = (business: SessionSubject) => setSessionCookie(BUSINESS_COOKIE, CLIENT_COOKIE, business)