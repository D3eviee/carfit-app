'use server'
import { BUSINESS_COOKIE, CLIENT_COOKIE } from "@/lib/session"
import { cookies } from "next/headers"

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete(CLIENT_COOKIE)
  cookieStore.delete(BUSINESS_COOKIE)
}