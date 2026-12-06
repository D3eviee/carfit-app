import { cn } from "@/utils"

const STATUS_STYLES = {
  reserved: { label: "Zarezerwowana", className: "bg-[#E8F9EE] text-[#15803D] border-[#BBF7D0]" },
  finished: { label: "Zakończona", className: "bg-[#E0ECFF] text-[#1D4ED8] border-[#BFDBFE]" },
  canceled: { label: "Anulowana", className: "bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]" },
} as const

export const DashboardReservationListItemStatus = ({ status }: { status: string }) => {
  const { label, className } = STATUS_STYLES[status as keyof typeof STATUS_STYLES] ?? STATUS_STYLES.finished

  return (
    <span className={cn("block px-3 py-0.5 rounded-lg w-fit h-fit border text-xs font-medium transition", className)}>
      {label}
    </span>
  )
}