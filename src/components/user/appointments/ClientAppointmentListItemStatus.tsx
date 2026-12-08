import { cn } from "@/utils"

const STATUSES = {
  reserved: { label: "Zarezerwowana", className: "bg-[#E8F9EE] text-[#15803D] border-[#BBF7D0]" },
  finished: { label: "Zakończona", className: "bg-[#E0ECFF] text-[#1D4ED8] border-[#BFDBFE]" },
  canceled: { label: "Anulowana", className: "bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]" },
} as const

export const ClientAppointmentListItemStatus = ({ status }: { status: string }) => {
  const config = STATUSES[status as keyof typeof STATUSES] ?? STATUSES.finished

  return (
    <div className={cn("px-3 py-0.5 rounded-lg w-fit h-fit border text-xs font-medium transition", config.className)}>
      {config.label}
    </div>
  )
}