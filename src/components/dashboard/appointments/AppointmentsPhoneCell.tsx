import { formatPhoneNumber } from "@/utils"

export const AppointmentsPhoneCell = ({ phone }: { phone: string | null }) => {
  return <p className="min-w-32 text-xs px-1 lg:text-sm">{phone ? formatPhoneNumber(phone) : "—"}</p>
}