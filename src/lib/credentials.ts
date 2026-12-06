import "server-only"
import bcrypt from "bcryptjs"

// Compared against when the account doesn't exist, so a missing email takes as long as a wrong password
const DUMMY_HASH = bcrypt.hashSync("carfit-timing-placeholder", 10)

export const INVALID_CREDENTIALS = "Nieprawidłowy email lub hasło"

export const isPasswordCorrect = async (password: string, hash: string | null | undefined) => {
  const matches = await bcrypt.compare(password, hash ?? DUMMY_HASH)
  return Boolean(hash) && matches
}